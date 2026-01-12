from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    database_url: str = "sqlite+aiosqlite:///./parking_enforcement.db"

    class Config:
        env_file = ".env"

settings = Settings()