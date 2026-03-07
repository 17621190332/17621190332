"""Social systems service - friends, guilds, chat."""
import json
from app.database import get_db


def get_friends(user_id: int) -> list:
    with get_db() as conn:
        char = conn.execute("SELECT id FROM characters WHERE user_id = ?", (user_id,)).fetchone()
        if not char:
            return []
        friends = conn.execute(
            """SELECT f.id, f.intimacy, f.created_at, c.name, c.level, c.class_type, c.race, c.current_zone
               FROM friends f JOIN characters c ON f.friend_character_id = c.id
               WHERE f.character_id = ?""",
            (char["id"],)
        ).fetchall()
        result = []
        for f in friends:
            intimacy_level = _get_intimacy_level(f["intimacy"])
            result.append({
                "id": f["id"],
                "name": f["name"],
                "level": f["level"],
                "class_type": f["class_type"],
                "race": f["race"],
                "zone": f["current_zone"],
                "intimacy": f["intimacy"],
                "intimacy_level": intimacy_level,
                "created_at": f["created_at"]
            })
        return result


def _get_intimacy_level(intimacy: int) -> str:
    if intimacy >= 10000:
        return "灵魂契约"
    elif intimacy >= 5000:
        return "生死之交"
    elif intimacy >= 2000:
        return "挚友"
    elif intimacy >= 500:
        return "朋友"
    else:
        return "点头之交"


def add_friend(user_id: int, target_name: str) -> dict:
    with get_db() as conn:
        char = conn.execute("SELECT id, name FROM characters WHERE user_id = ?", (user_id,)).fetchone()
        if not char:
            return {"error": "角色不存在"}

        target = conn.execute("SELECT id, name FROM characters WHERE name = ?", (target_name,)).fetchone()
        if not target:
            return {"error": f"未找到玩家: {target_name}"}

        if target["id"] == char["id"]:
            return {"error": "不能添加自己为好友"}

        existing = conn.execute(
            "SELECT id FROM friends WHERE character_id = ? AND friend_character_id = ?",
            (char["id"], target["id"])
        ).fetchone()
        if existing:
            return {"error": f"{target_name}已经是你的好友"}

        conn.execute(
            "INSERT INTO friends (character_id, friend_character_id) VALUES (?, ?)",
            (char["id"], target["id"])
        )
        conn.execute(
            "INSERT INTO friends (character_id, friend_character_id) VALUES (?, ?)",
            (target["id"], char["id"])
        )
        return {"message": f"已添加{target_name}为好友"}


def remove_friend(user_id: int, target_name: str) -> dict:
    with get_db() as conn:
        char = conn.execute("SELECT id FROM characters WHERE user_id = ?", (user_id,)).fetchone()
        if not char:
            return {"error": "角色不存在"}

        target = conn.execute("SELECT id FROM characters WHERE name = ?", (target_name,)).fetchone()
        if not target:
            return {"error": f"未找到玩家: {target_name}"}

        conn.execute(
            "DELETE FROM friends WHERE character_id = ? AND friend_character_id = ?",
            (char["id"], target["id"])
        )
        conn.execute(
            "DELETE FROM friends WHERE character_id = ? AND friend_character_id = ?",
            (target["id"], char["id"])
        )
        return {"message": f"已删除好友{target_name}"}


# ============================================================
# Guild System
# ============================================================
def create_guild(user_id: int, name: str) -> dict:
    with get_db() as conn:
        char = conn.execute("SELECT * FROM characters WHERE user_id = ?", (user_id,)).fetchone()
        if not char:
            return {"error": "角色不存在"}

        if char["gold"] < 1000:
            return {"error": "创建公会需要1000金币"}

        existing_member = conn.execute(
            "SELECT guild_id FROM guild_members WHERE character_id = ?", (char["id"],)
        ).fetchone()
        if existing_member:
            return {"error": "你已经加入了公会"}

        name_check = conn.execute("SELECT id FROM guilds WHERE name = ?", (name,)).fetchone()
        if name_check:
            return {"error": "公会名已存在"}

        conn.execute("UPDATE characters SET gold = gold - 1000 WHERE id = ?", (char["id"],))
        cursor = conn.execute(
            "INSERT INTO guilds (name, leader_id, level, member_count, max_members) VALUES (?, ?, 1, 1, 50)",
            (name, char["id"])
        )
        guild_id = cursor.lastrowid
        conn.execute(
            "INSERT INTO guild_members (guild_id, character_id, role) VALUES (?, ?, 'leader')",
            (guild_id, char["id"])
        )
        return {"message": f"成功创建公会【{name}】！", "guild_id": guild_id}


def get_guild_info(user_id: int) -> dict:
    with get_db() as conn:
        char = conn.execute("SELECT id FROM characters WHERE user_id = ?", (user_id,)).fetchone()
        if not char:
            return {"error": "角色不存在"}

        membership = conn.execute(
            "SELECT guild_id, role, contribution FROM guild_members WHERE character_id = ?",
            (char["id"],)
        ).fetchone()
        if not membership:
            return {"guild": None, "message": "你尚未加入公会"}

        guild = conn.execute("SELECT * FROM guilds WHERE id = ?", (membership["guild_id"],)).fetchone()
        if not guild:
            return {"guild": None}

        members = conn.execute(
            """SELECT gm.role, gm.contribution, c.name, c.level, c.class_type
               FROM guild_members gm JOIN characters c ON gm.character_id = c.id
               WHERE gm.guild_id = ? ORDER BY gm.role DESC, gm.contribution DESC""",
            (guild["id"],)
        ).fetchall()

        leader = conn.execute("SELECT name FROM characters WHERE id = ?", (guild["leader_id"],)).fetchone()

        return {
            "guild": {
                "id": guild["id"],
                "name": guild["name"],
                "level": guild["level"],
                "leader": leader["name"] if leader else "Unknown",
                "member_count": guild["member_count"],
                "max_members": guild["max_members"],
                "funds": guild["funds"],
                "notice": guild["notice"],
                "members": [dict(m) for m in members]
            },
            "my_role": membership["role"],
            "my_contribution": membership["contribution"]
        }


def join_guild(user_id: int, guild_name: str) -> dict:
    with get_db() as conn:
        char = conn.execute("SELECT id FROM characters WHERE user_id = ?", (user_id,)).fetchone()
        if not char:
            return {"error": "角色不存在"}

        existing = conn.execute(
            "SELECT guild_id FROM guild_members WHERE character_id = ?", (char["id"],)
        ).fetchone()
        if existing:
            return {"error": "你已经加入了公会，请先退出"}

        guild = conn.execute("SELECT * FROM guilds WHERE name = ?", (guild_name,)).fetchone()
        if not guild:
            return {"error": f"未找到公会: {guild_name}"}

        if guild["member_count"] >= guild["max_members"]:
            return {"error": "公会已满"}

        conn.execute(
            "INSERT INTO guild_members (guild_id, character_id, role) VALUES (?, ?, 'member')",
            (guild["id"], char["id"])
        )
        conn.execute("UPDATE guilds SET member_count = member_count + 1 WHERE id = ?", (guild["id"],))
        return {"message": f"已加入公会【{guild['name']}】"}


def leave_guild(user_id: int) -> dict:
    with get_db() as conn:
        char = conn.execute("SELECT id FROM characters WHERE user_id = ?", (user_id,)).fetchone()
        if not char:
            return {"error": "角色不存在"}

        membership = conn.execute(
            "SELECT guild_id, role FROM guild_members WHERE character_id = ?",
            (char["id"],)
        ).fetchone()
        if not membership:
            return {"error": "你不在任何公会中"}

        if membership["role"] == "leader":
            # Check if there are other members
            count = conn.execute(
                "SELECT COUNT(*) as cnt FROM guild_members WHERE guild_id = ?",
                (membership["guild_id"],)
            ).fetchone()
            if count["cnt"] > 1:
                return {"error": "会长不能直接退出公会，请先转让会长或解散公会"}
            # Disband guild
            conn.execute("DELETE FROM guild_members WHERE guild_id = ?", (membership["guild_id"],))
            conn.execute("DELETE FROM guilds WHERE id = ?", (membership["guild_id"],))
            return {"message": "公会已解散"}

        conn.execute("DELETE FROM guild_members WHERE character_id = ?", (char["id"],))
        conn.execute("UPDATE guilds SET member_count = member_count - 1 WHERE id = ?", (membership["guild_id"],))
        return {"message": "已退出公会"}


def list_guilds() -> list:
    with get_db() as conn:
        guilds = conn.execute(
            "SELECT g.*, c.name as leader_name FROM guilds g JOIN characters c ON g.leader_id = c.id ORDER BY g.level DESC, g.member_count DESC LIMIT 50"
        ).fetchall()
        return [dict(g) for g in guilds]


# ============================================================
# Chat System
# ============================================================
def send_chat(user_id: int, channel: str, content: str) -> dict:
    if not content or len(content) > 200:
        return {"error": "消息内容长度需在1-200字之间"}

    valid_channels = ["world", "faction", "zone", "team", "guild", "trade", "recruit"]
    if channel not in valid_channels:
        return {"error": f"无效的频道: {channel}"}

    with get_db() as conn:
        char = conn.execute("SELECT id, name FROM characters WHERE user_id = ?", (user_id,)).fetchone()
        if not char:
            return {"error": "角色不存在"}

        conn.execute(
            "INSERT INTO chat_messages (channel, sender_id, sender_name, content) VALUES (?, ?, ?, ?)",
            (channel, char["id"], char["name"], content)
        )
        return {"message": "消息已发送", "channel": channel}


def get_chat_messages(channel: str, limit: int = 50) -> list:
    with get_db() as conn:
        messages = conn.execute(
            "SELECT * FROM chat_messages WHERE channel = ? ORDER BY created_at DESC LIMIT ?",
            (channel, limit)
        ).fetchall()
        return [dict(m) for m in reversed(messages)]
