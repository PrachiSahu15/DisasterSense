from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.models.user import User
from app.models.user_schema import UserCreate
from app.models.login_schema import LoginRequest
from app.database.deps import get_db

from app.utils.security import hash_password, verify_password
from app.utils.jwt import create_access_token

router = APIRouter()

@router.post("/signup")
def signup(user: UserCreate, db: Session = Depends(get_db)):

    new_user = User(
        name=user.name,
        email=user.email,
        password=hash_password(user.password)
    )

    db.add(new_user)
    db.commit()
    db.refresh(new_user)

    return {
        "message": "User Registered Successfully",
        "user_id": new_user.id
    }

@router.post("/login")
def login(
    data: LoginRequest,
    db: Session = Depends(get_db)
):
    user = db.query(User).filter(
        User.email == data.email
    ).first()

    if not user:
        return {"message": "User not found"}

    if not verify_password(
        data.password,
        user.password
    ):
        return {"message": "Invalid password"}

    token = create_access_token(
    data={"sub": user.email}
)

    return {
    "access_token": token,
    "token_type": "bearer"
}