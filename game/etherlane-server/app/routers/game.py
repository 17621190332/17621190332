"""Main game routes - character, combat, equipment, pets, quests, social, inventory."""
from fastapi import APIRouter, HTTPException, Header
from typing import Optional
from app.models.schemas import (
    CharacterCreate, MoveRequest, BattleRequest, SkillUseRequest,
    PetActionRequest, MountActionRequest, QuestActionRequest,
    ShopBuyRequest, UseItemRequest, EquipRequest, EnhanceRequest,
    ChatSendRequest, GuildCreateRequest, GuildActionRequest,
    FriendActionRequest, PvpMatchRequest, DungeonEnterRequest, TalentRequest
)
from app.services.auth_service import get_user_from_token
from app.services import character_service, combat_service, equipment_service
from app.services import pet_service, quest_service, social_service, inventory_service
from app.data.game_data import RACES, CLASSES, ZONES, FACTIONS, DUNGEONS, MOUNT_TEMPLATES, PET_TEMPLATES, PVP_RANKS, EQUIPMENT_QUALITIES, EQUIPMENT_SLOT_NAMES

router = APIRouter(prefix="/api/game", tags=["game"])


def _get_user_id(authorization: str) -> int:
    if not authorization or not authorization.startswith("Bearer "):
        raise HTTPException(status_code=401, detail="未授权")
    token = authorization.split(" ")[1]
    result = get_user_from_token(token)
    if "error" in result:
        raise HTTPException(status_code=401, detail=result["error"])
    return result["user_id"]


# ============================================================
# Game Data Endpoints
# ============================================================
@router.get("/data/races")
async def get_races():
    return RACES


@router.get("/data/classes")
async def get_classes():
    return CLASSES


@router.get("/data/zones")
async def get_zones():
    return ZONES


@router.get("/data/factions")
async def get_factions():
    return FACTIONS


@router.get("/data/dungeons")
async def get_dungeons():
    return DUNGEONS


@router.get("/data/mounts")
async def get_mount_templates():
    return MOUNT_TEMPLATES


@router.get("/data/pets")
async def get_pet_templates():
    return PET_TEMPLATES


@router.get("/data/pvp_ranks")
async def get_pvp_ranks():
    return PVP_RANKS


@router.get("/data/equipment_qualities")
async def get_equip_qualities():
    return EQUIPMENT_QUALITIES


@router.get("/data/equipment_slots")
async def get_equip_slots():
    return EQUIPMENT_SLOT_NAMES


@router.get("/data/shop")
async def get_shop():
    return inventory_service.get_shop_items()


# ============================================================
# Character Endpoints
# ============================================================
@router.post("/character/create")
async def create_character(data: CharacterCreate, authorization: Optional[str] = Header(None)):
    user_id = _get_user_id(authorization)
    result = character_service.create_character(user_id, data.name, data.race, data.class_type, data.faction)
    if "error" in result:
        raise HTTPException(status_code=400, detail=result["error"])
    return result


@router.get("/character")
async def get_character(authorization: Optional[str] = Header(None)):
    user_id = _get_user_id(authorization)
    result = character_service.get_character(user_id)
    if "error" in result:
        raise HTTPException(status_code=404, detail=result["error"])
    return result


@router.post("/character/move")
async def move_character(data: MoveRequest, authorization: Optional[str] = Header(None)):
    user_id = _get_user_id(authorization)
    result = character_service.move_character(user_id, data.zone, data.x, data.y)
    if "error" in result:
        raise HTTPException(status_code=400, detail=result["error"])
    return result


@router.post("/character/talent")
async def allocate_talent(data: TalentRequest, authorization: Optional[str] = Header(None)):
    user_id = _get_user_id(authorization)
    result = character_service.allocate_talent(user_id, data.branch, data.points)
    if "error" in result:
        raise HTTPException(status_code=400, detail=result["error"])
    return result


@router.post("/character/heal")
async def heal_char(authorization: Optional[str] = Header(None)):
    user_id = _get_user_id(authorization)
    result = character_service.heal_character(user_id, hp_amount=9999, mp_amount=9999)
    if "error" in result:
        raise HTTPException(status_code=400, detail=result["error"])
    return result


# ============================================================
# Combat Endpoints
# ============================================================
@router.post("/combat/battle")
async def battle(data: BattleRequest, authorization: Optional[str] = Header(None)):
    user_id = _get_user_id(authorization)
    result = combat_service.battle_monster(user_id, data.target_name, data.zone)
    if "error" in result:
        raise HTTPException(status_code=400, detail=result["error"])
    return result


@router.post("/combat/dungeon")
async def dungeon(data: DungeonEnterRequest, authorization: Optional[str] = Header(None)):
    user_id = _get_user_id(authorization)
    result = combat_service.dungeon_battle(user_id, data.dungeon_id)
    if "error" in result:
        raise HTTPException(status_code=400, detail=result["error"])
    return result


@router.post("/combat/pvp")
async def pvp(data: PvpMatchRequest, authorization: Optional[str] = Header(None)):
    user_id = _get_user_id(authorization)
    result = combat_service.pvp_battle(user_id, data.arena_type)
    if "error" in result:
        raise HTTPException(status_code=400, detail=result["error"])
    return result


@router.get("/combat/pvp_records")
async def pvp_records(authorization: Optional[str] = Header(None)):
    user_id = _get_user_id(authorization)
    from app.database import get_db
    with get_db() as conn:
        char = conn.execute("SELECT id FROM characters WHERE user_id = ?", (user_id,)).fetchone()
        if not char:
            return []
        records = conn.execute(
            "SELECT * FROM pvp_records WHERE character_id = ? ORDER BY created_at DESC LIMIT 20",
            (char["id"],)
        ).fetchall()
        return [dict(r) for r in records]


@router.get("/combat/battle_logs")
async def battle_logs(authorization: Optional[str] = Header(None)):
    user_id = _get_user_id(authorization)
    from app.database import get_db
    with get_db() as conn:
        char = conn.execute("SELECT id FROM characters WHERE user_id = ?", (user_id,)).fetchone()
        if not char:
            return []
        logs = conn.execute(
            "SELECT * FROM battle_logs WHERE character_id = ? ORDER BY created_at DESC LIMIT 20",
            (char["id"],)
        ).fetchall()
        return [dict(l) for l in logs]


# ============================================================
# Equipment Endpoints
# ============================================================
@router.get("/equipment")
async def get_equipment(authorization: Optional[str] = Header(None)):
    user_id = _get_user_id(authorization)
    return equipment_service.get_equipment(user_id)


@router.post("/equipment/equip")
async def equip_item(data: EquipRequest, authorization: Optional[str] = Header(None)):
    user_id = _get_user_id(authorization)
    result = equipment_service.equip_item(user_id, data.equipment_id, data.action)
    if "error" in result:
        raise HTTPException(status_code=400, detail=result["error"])
    return result


@router.post("/equipment/enhance")
async def enhance(data: EnhanceRequest, authorization: Optional[str] = Header(None)):
    user_id = _get_user_id(authorization)
    result = equipment_service.enhance_equipment(user_id, data.equipment_id)
    if "error" in result:
        raise HTTPException(status_code=400, detail=result["error"])
    return result


@router.post("/equipment/sell/{equipment_id}")
async def sell_equip(equipment_id: int, authorization: Optional[str] = Header(None)):
    user_id = _get_user_id(authorization)
    result = equipment_service.sell_equipment(user_id, equipment_id)
    if "error" in result:
        raise HTTPException(status_code=400, detail=result["error"])
    return result


# ============================================================
# Pet Endpoints
# ============================================================
@router.get("/pets")
async def get_pets(authorization: Optional[str] = Header(None)):
    user_id = _get_user_id(authorization)
    return pet_service.get_pets(user_id)


@router.post("/pets/capture")
async def capture_pet(authorization: Optional[str] = Header(None)):
    user_id = _get_user_id(authorization)
    result = pet_service.capture_pet(user_id)
    if "error" in result:
        raise HTTPException(status_code=400, detail=result["error"])
    return result


@router.post("/pets/action")
async def pet_action(data: PetActionRequest, authorization: Optional[str] = Header(None)):
    user_id = _get_user_id(authorization)
    result = pet_service.pet_action(user_id, data.pet_id, data.action, data.data or "")
    if "error" in result:
        raise HTTPException(status_code=400, detail=result["error"])
    return result


# ============================================================
# Mount Endpoints
# ============================================================
@router.get("/mounts")
async def get_mounts(authorization: Optional[str] = Header(None)):
    user_id = _get_user_id(authorization)
    return pet_service.get_mounts(user_id)


@router.post("/mounts/action")
async def mount_action(data: MountActionRequest, authorization: Optional[str] = Header(None)):
    user_id = _get_user_id(authorization)
    result = pet_service.mount_action(user_id, data.mount_id, data.action)
    if "error" in result:
        raise HTTPException(status_code=400, detail=result["error"])
    return result


# ============================================================
# Quest Endpoints
# ============================================================
@router.get("/quests")
async def get_quests(authorization: Optional[str] = Header(None)):
    user_id = _get_user_id(authorization)
    result = quest_service.get_available_quests(user_id)
    if "error" in result:
        raise HTTPException(status_code=400, detail=result["error"])
    return result


@router.post("/quests/accept")
async def accept_quest(data: QuestActionRequest, authorization: Optional[str] = Header(None)):
    user_id = _get_user_id(authorization)
    result = quest_service.accept_quest(user_id, data.quest_id)
    if "error" in result:
        raise HTTPException(status_code=400, detail=result["error"])
    return result


@router.post("/quests/progress")
async def progress_quest(data: QuestActionRequest, authorization: Optional[str] = Header(None)):
    user_id = _get_user_id(authorization)
    result = quest_service.progress_quest(user_id, data.quest_id, data.action, data.action)
    if "error" in result:
        raise HTTPException(status_code=400, detail=result["error"])
    return result


@router.post("/quests/complete")
async def complete_quest(data: QuestActionRequest, authorization: Optional[str] = Header(None)):
    user_id = _get_user_id(authorization)
    result = quest_service.complete_quest(user_id, data.quest_id)
    if "error" in result:
        raise HTTPException(status_code=400, detail=result["error"])
    return result


@router.post("/quests/abandon")
async def abandon_quest(data: QuestActionRequest, authorization: Optional[str] = Header(None)):
    user_id = _get_user_id(authorization)
    result = quest_service.abandon_quest(user_id, data.quest_id)
    if "error" in result:
        raise HTTPException(status_code=400, detail=result["error"])
    return result


# ============================================================
# Inventory Endpoints
# ============================================================
@router.get("/inventory")
async def get_inventory(authorization: Optional[str] = Header(None)):
    user_id = _get_user_id(authorization)
    return inventory_service.get_inventory(user_id)


@router.post("/inventory/buy")
async def buy_item(data: ShopBuyRequest, authorization: Optional[str] = Header(None)):
    user_id = _get_user_id(authorization)
    result = inventory_service.buy_item(user_id, data.item_name, data.quantity)
    if "error" in result:
        raise HTTPException(status_code=400, detail=result["error"])
    return result


@router.post("/inventory/use")
async def use_item(data: UseItemRequest, authorization: Optional[str] = Header(None)):
    user_id = _get_user_id(authorization)
    result = inventory_service.use_item(user_id, data.item_id)
    if "error" in result:
        raise HTTPException(status_code=400, detail=result["error"])
    return result


# ============================================================
# Social Endpoints
# ============================================================
@router.get("/friends")
async def get_friends(authorization: Optional[str] = Header(None)):
    user_id = _get_user_id(authorization)
    return social_service.get_friends(user_id)


@router.post("/friends/action")
async def friend_action(data: FriendActionRequest, authorization: Optional[str] = Header(None)):
    user_id = _get_user_id(authorization)
    if data.action == "add":
        result = social_service.add_friend(user_id, data.target_name)
    elif data.action == "remove":
        result = social_service.remove_friend(user_id, data.target_name)
    else:
        raise HTTPException(status_code=400, detail="无效的操作")
    if "error" in result:
        raise HTTPException(status_code=400, detail=result["error"])
    return result


@router.post("/guild/create")
async def create_guild(data: GuildCreateRequest, authorization: Optional[str] = Header(None)):
    user_id = _get_user_id(authorization)
    result = social_service.create_guild(user_id, data.name)
    if "error" in result:
        raise HTTPException(status_code=400, detail=result["error"])
    return result


@router.get("/guild")
async def get_guild(authorization: Optional[str] = Header(None)):
    user_id = _get_user_id(authorization)
    return social_service.get_guild_info(user_id)


@router.get("/guild/list")
async def list_guilds():
    return social_service.list_guilds()


@router.post("/guild/join")
async def join_guild(data: GuildActionRequest, authorization: Optional[str] = Header(None)):
    user_id = _get_user_id(authorization)
    if not data.target_name:
        raise HTTPException(status_code=400, detail="请提供公会名称")
    result = social_service.join_guild(user_id, data.target_name)
    if "error" in result:
        raise HTTPException(status_code=400, detail=result["error"])
    return result


@router.post("/guild/leave")
async def leave_guild(authorization: Optional[str] = Header(None)):
    user_id = _get_user_id(authorization)
    result = social_service.leave_guild(user_id)
    if "error" in result:
        raise HTTPException(status_code=400, detail=result["error"])
    return result


@router.post("/chat/send")
async def send_chat(data: ChatSendRequest, authorization: Optional[str] = Header(None)):
    user_id = _get_user_id(authorization)
    result = social_service.send_chat(user_id, data.channel, data.content)
    if "error" in result:
        raise HTTPException(status_code=400, detail=result["error"])
    return result


@router.get("/chat/{channel}")
async def get_chat(channel: str):
    return social_service.get_chat_messages(channel)


# ============================================================
# Skills Endpoints
# ============================================================
@router.get("/skills")
async def get_skills(authorization: Optional[str] = Header(None)):
    user_id = _get_user_id(authorization)
    from app.database import get_db
    with get_db() as conn:
        char = conn.execute("SELECT id, class_type FROM characters WHERE user_id = ?", (user_id,)).fetchone()
        if not char:
            return []
        skills = conn.execute("SELECT * FROM skills WHERE character_id = ?", (char["id"],)).fetchall()
        result = []
        for s in skills:
            skill_data = {}
            class_data = CLASSES.get(char["class_type"], {})
            for sk in class_data.get("skills", []):
                if sk["id"] == s["skill_id"]:
                    skill_data = sk
                    break
            result.append({**dict(s), **skill_data})
        return result


# ============================================================
# Leaderboard Endpoints
# ============================================================
@router.get("/leaderboard/level")
async def level_leaderboard():
    from app.database import get_db
    with get_db() as conn:
        chars = conn.execute(
            "SELECT name, race, class_type, level, faction FROM characters ORDER BY level DESC, exp DESC LIMIT 50"
        ).fetchall()
        return [dict(c) for c in chars]


@router.get("/leaderboard/pvp")
async def pvp_leaderboard():
    from app.database import get_db
    with get_db() as conn:
        records = conn.execute(
            """SELECT c.name, c.class_type, c.level, p.arena_rating
               FROM pvp_records p JOIN characters c ON p.character_id = c.id
               WHERE p.id IN (SELECT MAX(id) FROM pvp_records GROUP BY character_id)
               ORDER BY p.arena_rating DESC LIMIT 50"""
        ).fetchall()
        return [dict(r) for r in records]
