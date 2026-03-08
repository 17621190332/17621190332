"""武侠仙侠系统 API 路由"""
from fastapi import APIRouter, HTTPException, Header
from typing import Optional
from app.models.schemas import (
    SectJoinRequest, CultivateRequest, NPCDialogueRequest, WuxiaQuestRequest
)
from app.services.auth_service import get_user_from_token
from app.services import wuxia_service

router = APIRouter(prefix="/api/wuxia", tags=["wuxia"])


def _get_user_id(authorization: str) -> int:
    if not authorization or not authorization.startswith("Bearer "):
        raise HTTPException(status_code=401, detail="未授权")
    token = authorization.split(" ")[1]
    result = get_user_from_token(token)
    if "error" in result:
        raise HTTPException(status_code=401, detail=result["error"])
    return result["user_id"]


@router.post("/init")
async def init_wuxia_data(authorization: Optional[str] = Header(None)):
    """初始化武侠仙侠数据"""
    user_id = _get_user_id(authorization)
    try:
        wuxia_service.init_wuxia_data()
        return {"message": "武侠仙侠数据初始化成功"}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/sects")
async def get_sects():
    """获取所有门派列表"""
    try:
        return {"sects": wuxia_service.get_sects_list()}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/sects/{sect_id}")
async def get_sect(sect_id: str):
    """获取门派详细信息"""
    try:
        result = wuxia_service.get_sect_info(sect_id)
        if "error" in result:
            raise HTTPException(status_code=404, detail=result["error"])
        return result
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/sects/join")
async def join_sect(
    request: SectJoinRequest,
    authorization: Optional[str] = Header(None)
):
    """加入门派"""
    user_id = _get_user_id(authorization)
    try:
        result = wuxia_service.join_sect(user_id, request.sect_id)
        if "error" in result:
            raise HTTPException(status_code=400, detail=result["error"])
        return result
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/my-sect")
async def get_my_sect(authorization: Optional[str] = Header(None)):
    """获取我的门派信息"""
    user_id = _get_user_id(authorization)
    try:
        result = wuxia_service.get_character_sect(user_id)
        if "error" in result:
            raise HTTPException(status_code=400, detail=result["error"])
        return result
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/sects/leave")
async def leave_sect(authorization: Optional[str] = Header(None)):
    """离开门派"""
    user_id = _get_user_id(authorization)
    try:
        result = wuxia_service.leave_sect(user_id)
        if "error" in result:
            raise HTTPException(status_code=400, detail=result["error"])
        return result
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/cultivation")
async def get_cultivation(authorization: Optional[str] = Header(None)):
    """获取修仙信息"""
    user_id = _get_user_id(authorization)
    try:
        result = wuxia_service.get_cultivation_info(user_id)
        if "error" in result:
            raise HTTPException(status_code=400, detail=result["error"])
        return result
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/cultivation/cultivate")
async def cultivate(
    request: CultivateRequest,
    authorization: Optional[str] = Header(None)
):
    """修炼灵力"""
    user_id = _get_user_id(authorization)
    try:
        result = wuxia_service.cultivate_spiritual_power(user_id, request.amount)
        if "error" in result:
            raise HTTPException(status_code=400, detail=result["error"])
        return result
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/npcs")
async def get_npcs(zone: Optional[str] = None):
    """获取NPC列表"""
    try:
        return {"npcs": wuxia_service.get_npc_list(zone)}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/npcs/dialogue")
async def get_npc_dialogue(request: NPCDialogueRequest):
    """获取NPC对话"""
    try:
        result = wuxia_service.get_npc_dialogue(request.npc_id, request.dialogue_id)
        if "error" in result:
            raise HTTPException(status_code=404, detail=result["error"])
        return result
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/quests")
async def get_quests(
    quest_type: str = "all",
    authorization: Optional[str] = Header(None)
):
    """获取武侠仙侠任务"""
    user_id = _get_user_id(authorization)
    try:
        result = wuxia_service.get_wuxia_quests(user_id, quest_type)
        if "error" in result:
            raise HTTPException(status_code=400, detail=result["error"])
        return result
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/zones/{zone_id}")
async def get_zone(zone_id: str):
    """获取武侠仙侠区域信息"""
    try:
        result = wuxia_service.get_wuxia_zone(zone_id)
        if "error" in result:
            raise HTTPException(status_code=404, detail=result["error"])
        return result
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/zones/{zone_id}/monsters")
async def get_zone_monsters(zone_id: str):
    """获取区域怪物"""
    try:
        return {"monsters": wuxia_service.get_wuxia_monsters(zone_id)}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/achievements")
async def get_achievements(authorization: Optional[str] = Header(None)):
    """获取成就列表"""
    user_id = _get_user_id(authorization)
    try:
        result = wuxia_service.get_achievements(user_id)
        if "error" in result:
            raise HTTPException(status_code=400, detail=result["error"])
        return result
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/xianxia/story")
async def get_xianxia_main_story(act_id: Optional[str] = None):
    """获取仙侠主线剧情"""
    try:
        result = wuxia_service.get_xianxia_main_story(act_id)
        if "error" in result:
            raise HTTPException(status_code=404, detail=result["error"])
        return result
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/xianxia/love-quests")
async def get_xianxia_love_quests(line_id: Optional[str] = None):
    """获取仙侠情缘任务"""
    try:
        result = wuxia_service.get_xianxia_love_quests(line_id)
        if "error" in result:
            raise HTTPException(status_code=404, detail=result["error"])
        return result
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/xianxia/adventure-quests")
async def get_xianxia_adventure_quests():
    """获取仙侠奇遇任务"""
    try:
        return {"quests": wuxia_service.get_xianxia_adventure_quests()}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/xianxia/hidden-quests")
async def get_xianxia_hidden_quests():
    """获取仙侠隐藏任务"""
    try:
        return {"quests": wuxia_service.get_xianxia_hidden_quests()}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/xianxia/daily-quests")
async def get_xianxia_daily_quests():
    """获取仙侠日常任务"""
    try:
        return {"quests": wuxia_service.get_xianxia_daily_quests()}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/xianxia/faction-quests")
async def get_xianxia_faction_quests(faction: Optional[str] = None):
    """获取仙侠阵营任务"""
    try:
        result = wuxia_service.get_xianxia_faction_quests(faction)
        if "error" in result:
            raise HTTPException(status_code=404, detail=result["error"])
        return result
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/xianxia/achievements")
async def get_xianxia_achievements():
    """获取仙侠成就列表"""
    try:
        return {"achievements": wuxia_service.get_xianxia_achievements()}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/xianxia/zones")
async def get_xianxia_zones(zone_id: Optional[str] = None):
    """获取仙侠区域"""
    try:
        result = wuxia_service.get_xianxia_zones(zone_id)
        if "error" in result:
            raise HTTPException(status_code=404, detail=result["error"])
        return result
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/xianxia/npcs")
async def get_xianxia_npcs(npc_id: Optional[str] = None):
    """获取仙侠NPC"""
    try:
        result = wuxia_service.get_xianxia_npcs(npc_id)
        if "error" in result:
            raise HTTPException(status_code=404, detail=result["error"])
        return result
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/xianxia/monsters")
async def get_xianxia_monsters():
    """获取仙侠怪物列表"""
    try:
        return {"monsters": wuxia_service.get_xianxia_monsters()}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/quests/complete")
async def get_complete_quests(
    quest_type: str = "all",
    authorization: Optional[str] = Header(None)
):
    """获取完整的武侠仙侠任务（包含仙侠扩展）"""
    user_id = _get_user_id(authorization)
    try:
        result = wuxia_service.get_complete_wuxia_quests(user_id, quest_type)
        if "error" in result:
            raise HTTPException(status_code=400, detail=result["error"])
        return result
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
