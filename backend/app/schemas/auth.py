from typing import Generic, TypeVar
from uuid import UUID

from pydantic import BaseModel, Field, field_validator

DataT = TypeVar("DataT")


class ApiResponse(BaseModel, Generic[DataT]):
    code: int
    message: str
    data: DataT | None


class RegisterRequest(BaseModel):
    username: str = Field()
    password: str = Field()

    @field_validator("username")
    @classmethod
    def validate_username(cls, value: str) -> str:
        username = value.strip()
        if not username:
            raise ValueError("用户名不能为空")
        return username

    @field_validator("password")
    @classmethod
    def validate_password(cls, value: str) -> str:
        if not value:
            raise ValueError("密码不能为空")
        if len(value) < 6:
            raise ValueError("密码长度至少 6 位")
        return value


class RegisterResponse(BaseModel):
    id: UUID
    username: str


class LoginRequest(BaseModel):
    username: str = Field()
    password: str = Field()

    @field_validator("username")
    @classmethod
    def validate_username(cls, value: str) -> str:
        username = value.strip()
        if not username:
            raise ValueError("用户名不能为空")
        return username

    @field_validator("password")
    @classmethod
    def validate_password(cls, value: str) -> str:
        if not value:
            raise ValueError("密码不能为空")
        return value


class LoginUser(BaseModel):
    id: UUID
    username: str


class LoginResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: LoginUser
