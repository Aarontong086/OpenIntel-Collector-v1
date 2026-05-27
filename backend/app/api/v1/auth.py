from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.api.deps import get_current_user
from app.core.database import get_db
from app.models.user import User
from app.schemas.auth import (
    ApiResponse,
    LoginRequest,
    LoginResponse,
    RegisterRequest,
    RegisterResponse,
)
from app.schemas.user import CurrentUserResponse
from app.services.auth_service import (
    DuplicateUsernameError,
    InactiveUserError,
    InvalidCredentialsError,
    login_user,
    register_user,
)

router = APIRouter(prefix="/auth", tags=["auth"])


@router.post("/register", response_model=ApiResponse[RegisterResponse])
def register(payload: RegisterRequest, db: Session = Depends(get_db)):
    try:
        user = register_user(db, payload)
    except DuplicateUsernameError as exc:
        return ApiResponse[RegisterResponse](code=1001, message=str(exc), data=None)

    return ApiResponse[RegisterResponse](
        code=0,
        message="success",
        data=RegisterResponse(id=user.id, username=user.username),
    )


@router.post("/login", response_model=ApiResponse[LoginResponse])
def login(payload: LoginRequest, db: Session = Depends(get_db)):
    try:
        login_result = login_user(db, payload)
    except InvalidCredentialsError as exc:
        return ApiResponse[LoginResponse](code=1002, message=str(exc), data=None)
    except InactiveUserError as exc:
        return ApiResponse[LoginResponse](code=1003, message=str(exc), data=None)

    return ApiResponse[LoginResponse](
        code=0,
        message="success",
        data=login_result,
    )


@router.get("/me", response_model=ApiResponse[CurrentUserResponse])
def me(current_user: User = Depends(get_current_user)):
    return ApiResponse[CurrentUserResponse](
        code=0,
        message="success",
        data=CurrentUserResponse.model_validate(current_user),
    )
