import os
from dataclasses import dataclass


@dataclass(frozen=True)
class Settings:
    database_url: str = os.getenv(
        "DATABASE_URL",
        "postgresql+psycopg://openintel:openintel_password@localhost:5432/openintel",
    )
    secret_key: str = os.getenv(
        "SECRET_KEY",
        "openintel-dev-secret-change-me",
    )
    access_token_expire_minutes: int = int(
        os.getenv("ACCESS_TOKEN_EXPIRE_MINUTES", "1440")
    )


settings = Settings()
