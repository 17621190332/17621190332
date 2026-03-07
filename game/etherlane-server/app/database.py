"""Database module using SQLite for game data persistence."""
import sqlite3
import os
import json
from contextlib import contextmanager

DB_PATH = os.environ.get("DB_PATH", "game.db")


def get_db_path():
    if os.path.exists("/data"):
        return "/data/app.db"
    return DB_PATH


@contextmanager
def get_db():
    conn = sqlite3.connect(get_db_path())
    conn.row_factory = sqlite3.Row
    conn.execute("PRAGMA journal_mode=WAL")
    conn.execute("PRAGMA foreign_keys=ON")
    try:
        yield conn
        conn.commit()
    except Exception:
        conn.rollback()
        raise
    finally:
        conn.close()


def init_db():
    with get_db() as conn:
        conn.executescript("""
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            username TEXT UNIQUE NOT NULL,
            password_hash TEXT NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        );

        CREATE TABLE IF NOT EXISTS characters (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER NOT NULL,
            name TEXT UNIQUE NOT NULL,
            race TEXT NOT NULL,
            class_type TEXT NOT NULL,
            faction TEXT NOT NULL,
            level INTEGER DEFAULT 1,
            exp INTEGER DEFAULT 0,
            hp INTEGER DEFAULT 100,
            max_hp INTEGER DEFAULT 100,
            mp INTEGER DEFAULT 50,
            max_mp INTEGER DEFAULT 50,
            attack INTEGER DEFAULT 10,
            defense INTEGER DEFAULT 5,
            magic_attack INTEGER DEFAULT 8,
            magic_defense INTEGER DEFAULT 4,
            speed INTEGER DEFAULT 10,
            crit_rate REAL DEFAULT 0.05,
            crit_damage REAL DEFAULT 1.5,
            gold INTEGER DEFAULT 100,
            star_core_fragments INTEGER DEFAULT 0,
            current_zone TEXT DEFAULT 'holy_light_plains',
            current_x INTEGER DEFAULT 400,
            current_y INTEGER DEFAULT 300,
            talent_points INTEGER DEFAULT 0,
            talent_build TEXT DEFAULT '{}',
            title TEXT DEFAULT '',
            faction_reputation INTEGER DEFAULT 0,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (user_id) REFERENCES users(id)
        );

        CREATE TABLE IF NOT EXISTS equipment (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            character_id INTEGER NOT NULL,
            name TEXT NOT NULL,
            slot TEXT NOT NULL,
            quality TEXT NOT NULL DEFAULT 'common',
            level_req INTEGER DEFAULT 1,
            attack_bonus INTEGER DEFAULT 0,
            defense_bonus INTEGER DEFAULT 0,
            magic_attack_bonus INTEGER DEFAULT 0,
            magic_defense_bonus INTEGER DEFAULT 0,
            hp_bonus INTEGER DEFAULT 0,
            mp_bonus INTEGER DEFAULT 0,
            speed_bonus INTEGER DEFAULT 0,
            crit_rate_bonus REAL DEFAULT 0,
            special_effect TEXT DEFAULT '',
            affixes TEXT DEFAULT '[]',
            enhance_level INTEGER DEFAULT 0,
            star_slots INTEGER DEFAULT 0,
            equipped INTEGER DEFAULT 0,
            description TEXT DEFAULT '',
            FOREIGN KEY (character_id) REFERENCES characters(id)
        );

        CREATE TABLE IF NOT EXISTS inventory (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            character_id INTEGER NOT NULL,
            item_name TEXT NOT NULL,
            item_type TEXT NOT NULL,
            quantity INTEGER DEFAULT 1,
            quality TEXT DEFAULT 'common',
            description TEXT DEFAULT '',
            data TEXT DEFAULT '{}',
            FOREIGN KEY (character_id) REFERENCES characters(id)
        );

        CREATE TABLE IF NOT EXISTS pets (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            character_id INTEGER NOT NULL,
            name TEXT NOT NULL,
            species TEXT NOT NULL,
            pet_type TEXT NOT NULL,
            quality TEXT NOT NULL DEFAULT 'common',
            level INTEGER DEFAULT 1,
            exp INTEGER DEFAULT 0,
            hp INTEGER DEFAULT 50,
            attack INTEGER DEFAULT 5,
            defense INTEGER DEFAULT 3,
            speed INTEGER DEFAULT 5,
            intimacy INTEGER DEFAULT 0,
            skills TEXT DEFAULT '[]',
            is_active INTEGER DEFAULT 0,
            growth_rate REAL DEFAULT 1.0,
            aptitude_attack TEXT DEFAULT 'C',
            aptitude_defense TEXT DEFAULT 'C',
            aptitude_speed TEXT DEFAULT 'C',
            aptitude_hp TEXT DEFAULT 'C',
            FOREIGN KEY (character_id) REFERENCES characters(id)
        );

        CREATE TABLE IF NOT EXISTS mounts (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            character_id INTEGER NOT NULL,
            name TEXT NOT NULL,
            mount_type TEXT NOT NULL,
            category TEXT NOT NULL DEFAULT 'land',
            quality TEXT NOT NULL DEFAULT 'common',
            speed_bonus REAL DEFAULT 0.6,
            skills TEXT DEFAULT '[]',
            is_active INTEGER DEFAULT 0,
            FOREIGN KEY (character_id) REFERENCES characters(id)
        );

        CREATE TABLE IF NOT EXISTS quests (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            character_id INTEGER NOT NULL,
            quest_id TEXT NOT NULL,
            quest_type TEXT NOT NULL,
            status TEXT DEFAULT 'active',
            progress TEXT DEFAULT '{}',
            started_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            completed_at TIMESTAMP,
            FOREIGN KEY (character_id) REFERENCES characters(id)
        );

        CREATE TABLE IF NOT EXISTS skills (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            character_id INTEGER NOT NULL,
            skill_id TEXT NOT NULL,
            skill_name TEXT NOT NULL,
            level INTEGER DEFAULT 1,
            cooldown REAL DEFAULT 0,
            is_equipped INTEGER DEFAULT 1,
            slot_index INTEGER DEFAULT 0,
            FOREIGN KEY (character_id) REFERENCES characters(id)
        );

        CREATE TABLE IF NOT EXISTS friends (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            character_id INTEGER NOT NULL,
            friend_character_id INTEGER NOT NULL,
            intimacy INTEGER DEFAULT 0,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (character_id) REFERENCES characters(id),
            FOREIGN KEY (friend_character_id) REFERENCES characters(id)
        );

        CREATE TABLE IF NOT EXISTS guilds (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT UNIQUE NOT NULL,
            leader_id INTEGER NOT NULL,
            level INTEGER DEFAULT 1,
            member_count INTEGER DEFAULT 1,
            max_members INTEGER DEFAULT 50,
            funds INTEGER DEFAULT 0,
            notice TEXT DEFAULT '',
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (leader_id) REFERENCES characters(id)
        );

        CREATE TABLE IF NOT EXISTS guild_members (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            guild_id INTEGER NOT NULL,
            character_id INTEGER NOT NULL,
            role TEXT DEFAULT 'member',
            contribution INTEGER DEFAULT 0,
            joined_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (guild_id) REFERENCES guilds(id),
            FOREIGN KEY (character_id) REFERENCES characters(id)
        );

        CREATE TABLE IF NOT EXISTS chat_messages (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            channel TEXT NOT NULL,
            sender_id INTEGER NOT NULL,
            sender_name TEXT NOT NULL,
            content TEXT NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (sender_id) REFERENCES characters(id)
        );

        CREATE TABLE IF NOT EXISTS battle_logs (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            character_id INTEGER NOT NULL,
            battle_type TEXT NOT NULL,
            enemy_name TEXT NOT NULL,
            result TEXT NOT NULL,
            exp_gained INTEGER DEFAULT 0,
            gold_gained INTEGER DEFAULT 0,
            loot TEXT DEFAULT '[]',
            details TEXT DEFAULT '{}',
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (character_id) REFERENCES characters(id)
        );

        CREATE TABLE IF NOT EXISTS pvp_records (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            character_id INTEGER NOT NULL,
            opponent_name TEXT NOT NULL,
            result TEXT NOT NULL,
            rating_change INTEGER DEFAULT 0,
            arena_rating INTEGER DEFAULT 1000,
            season INTEGER DEFAULT 1,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (character_id) REFERENCES characters(id)
        );
        """)
