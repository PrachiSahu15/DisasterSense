from fastapi import APIRouter, Depends
from app.utils.jwt import verify_token

router = APIRouter()

@router.get("/profile")
def profile(
    current_user = Depends(verify_token)
):
    return {
        "message": "Protected Route",
        "user": current_user
    }