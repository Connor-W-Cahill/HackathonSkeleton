from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    DATABASE_URL: str = "postgresql+asyncpg://postgres:postgres@db:5432/hackathon"
    GITHUB_TOKEN: str | None = None
    ANTHROPIC_API_KEY: str | None = None

    model_config = {"env_file": ".env"}


settings = Settings()
