from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    database_url: str = "postgresql://postgres@localhost/parking_enforcement"

    class Config:
        env_file = ".env"

settings = Settings()