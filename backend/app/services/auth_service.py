from datetime import datetime, timezone

from sqlalchemy import select
from sqlalchemy.orm import Session

from app.core.security import create_access_token, hash_password, verify_password
from app.models.user import User
from app.schemas.auth import LoginRequest, LoginResponse, LoginUser, RegisterRequest


class DuplicateUsernameError(Exception):
    pass


class InvalidCredentialsError(Exception):
    pass


class InactiveUserError(Exception):
    pass


def register_user(db: Session, payload: RegisterRequest) -> User:
    username = payload.username.strip()

    existing_user = db.scalar(select(User).where(User.username == username))
    if existing_user is not None:
        raise DuplicateUsernameError("用户名已存在")

    user = User(
        username=username,
        email=f"{username}@local.openintel",
        hashed_password=hash_password(payload.password),
    )
    db.add(user)
    db.commit()
    db.refresh(user)
    return user


def login_user(db: Session, payload: LoginRequest) -> LoginResponse:
    username = payload.username.strip()
    user = db.scalar(select(User).where(User.username == username))

    if user is None:
        raise InvalidCredentialsError("用户名或密码错误")

    if not user.is_active:
        raise InactiveUserError("用户已被禁用")

    if not verify_password(payload.password, user.hashed_password):
        raise InvalidCredentialsError("用户名或密码错误")

    user.last_login_at = datetime.now(timezone.utc)
    db.add(user)
    db.commit()
    db.refresh(user)

    access_token = create_access_token(
        subject=str(user.id),
        extra_claims={"username": user.username},
    )
    return LoginResponse(
        access_token=access_token,
        token_type="bearer",
        user=LoginUser(id=user.id, username=user.username),
    )
