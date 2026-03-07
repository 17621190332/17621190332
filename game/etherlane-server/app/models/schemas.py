"""Pydantic schemas for API request/response models."""
from pydantic import BaseModel, Field
from typing import Optional


class UserRegister(BaseModel):
    username: str = Field(..., min_length=3, max_length=20)
    password: str = Field(..., min_length=6, max_length=50)


class UserLogin(BaseModel):
    username: str
    password: str


class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user_id: int
    username: str


class CharacterCreate(BaseModel):
    name: str = Field(..., min_length=2, max_length=16)
    race: str
    class_type: str
    faction: str


class CharacterResponse(BaseModel):
    id: int
    name: str
    race: str
    class_type: str
    faction: str
    level: int
    exp: int
    hp: int
    max_hp: int
    mp: int
    max_mp: int
    attack: int
    defense: int
    magic_attack: int
    magic_defense: int
    speed: int
    crit_rate: float
    crit_damage: float
    gold: int
    star_core_fragments: int
    current_zone: str
    current_x: int
    current_y: int
    talent_points: int
    talent_build: str
    title: str
    faction_reputation: int


class MoveRequest(BaseModel):
    zone: str
    x: int
    y: int


class EquipmentResponse(BaseModel):
    id: int
    name: str
    slot: str
    quality: str
    level_req: int
    attack_bonus: int
    defense_bonus: int
    magic_attack_bonus: int
    magic_defense_bonus: int
    hp_bonus: int
    mp_bonus: int
    speed_bonus: int
    crit_rate_bonus: float
    special_effect: str
    affixes: str
    enhance_level: int
    star_slots: int
    equipped: int
    description: str


class BattleRequest(BaseModel):
    target_name: str
    zone: str


class SkillUseRequest(BaseModel):
    skill_id: str
    target_name: str


class PetActionRequest(BaseModel):
    pet_id: int
    action: str  # activate, feed, rename
    data: Optional[str] = None


class MountActionRequest(BaseModel):
    mount_id: int
    action: str  # activate, rename


class QuestActionRequest(BaseModel):
    quest_id: str
    action: str  # accept, progress, complete, abandon


class ShopBuyRequest(BaseModel):
    item_name: str
    quantity: int = 1


class UseItemRequest(BaseModel):
    item_id: int


class EquipRequest(BaseModel):
    equipment_id: int
    action: str  # equip, unequip


class EnhanceRequest(BaseModel):
    equipment_id: int


class ChatSendRequest(BaseModel):
    channel: str
    content: str


class GuildCreateRequest(BaseModel):
    name: str = Field(..., min_length=2, max_length=20)


class GuildActionRequest(BaseModel):
    action: str  # join, leave, invite, kick, promote
    target_name: Optional[str] = None


class FriendActionRequest(BaseModel):
    action: str  # add, remove, accept
    target_name: str


class PvpMatchRequest(BaseModel):
    arena_type: str  # 1v1, 3v3, 5v5


class DungeonEnterRequest(BaseModel):
    dungeon_id: str


class TalentRequest(BaseModel):
    branch: str
    points: int = 1
