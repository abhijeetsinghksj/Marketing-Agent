from celery import Celery

from app.config import settings

celery_app = Celery(
    "ai_marketing_agent",
    broker=settings.redis_url,
    backend=settings.redis_url,
)

celery_app.conf.task_default_queue = "marketing"


@celery_app.task(name="health.ping")
def ping() -> str:
    return "pong"
