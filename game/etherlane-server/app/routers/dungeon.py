"""Dungeon and Boss Battle routes - 副本与Boss战路由"""
from fastapi import APIRouter, HTTPException, Header
from typing import Optional
from pydantic import BaseModel
from app.services.auth_service import get_user_from_token
from app.services import dungeon_service

router = APIRouter(prefix="/api/dungeon", tags=["dungeon"])


class DungeonStartRequest(BaseModel):
    dungeon_id: str


class BattleTurnRequest(BaseModel):
    session_id: int
    action: str
    skill_id: Optional[str] = None


def _get_user_id(authorization: str) -> int:
    if not authorization or not authorization.startswith("Bearer "):
        raise HTTPException(status_code=401, detail="未授权")
    token = authorization.split(" ")[1]
    result = get_user_from_token(token)
    if "error" in result:
        raise HTTPException(status_code=401, detail=result["error"])
    return result["user_id"]


@router.get("/list")
async def get_dungeon_list():
    """获取副本列表"""
    return dungeon_service.get_dungeon_list()


@router.post("/start")
async def start_dungeon(
    data: DungeonStartRequest,
    authorization: Optional[str] = Header(None)
):
    """开始副本"""
    user_id = _get_user_id(authorization)
    result = dungeon_service.start_dungeon(user_id, data.dungeon_id)
    if "error" in result:
        raise HTTPException(status_code=400, detail=result["error"])
    return result


@router.post("/battle")
async def boss_battle(
    data: BattleTurnRequest,
    authorization: Optional[str] = Header(None)
):
    """Boss战回合"""
    user_id = _get_user_id(authorization)
    result = dungeon_service.boss_battle_turn(
        user_id, data.session_id, data.action, data.skill_id
    )
    if "error" in result:
        raise HTTPException(status_code=400, detail=result["error"])
    return result
