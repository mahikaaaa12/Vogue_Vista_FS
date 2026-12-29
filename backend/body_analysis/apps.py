import os
import sys
import logging
import threading
from django.apps import AppConfig

logger = logging.getLogger(__name__)
_WARMUP_LOCK = threading.Lock()
_WARMUP_STARTED = False


def warmup_body_analysis_assets() -> None:
    """Preload male and female measurement classifiers and warm up MediaPipe Pose once."""
    try:
        from ml_service.shared.config import MLConfig
        from ml_service.shared.model_loader import ModelLoader
        from ml_service.image_models.feature_extraction import landmarks as lm_mod

        loader = ModelLoader()
        loader.preload_models([
            MLConfig.FEMALE_CLASSIFIER_PATH,
            MLConfig.MALE_CLASSIFIER_PATH,
        ])
        if hasattr(lm_mod, "warmup_pose"):
            lm_mod.warmup_pose()
    except Exception as exc:
        logger.warning("Startup model warmup skipped: %s", exc)


class BodyAnalysisConfig(AppConfig):
    name = 'body_analysis'
    verbose_name = 'Body Analysis Engine'

    @property
    def default_auto_field(self):
        if os.environ.get("MONGODB_URI"):
            return "django_mongodb_backend.fields.ObjectIdAutoField"
        return "django.db.models.BigAutoField"

    def ready(self):
        global _WARMUP_STARTED
        skip_cmds = {"makemigrations", "migrate", "collectstatic", "createsuperuser", "check", "shell", "showmigrations"}
        if any(cmd in sys.argv for cmd in skip_cmds):
            return
        if os.environ.get("DISABLE_ML_WARMUP", "").strip().lower() in {"1", "true", "yes"}:
            return
        with _WARMUP_LOCK:
            if _WARMUP_STARTED:
                return
            _WARMUP_STARTED = True
            t = threading.Thread(target=warmup_body_analysis_assets, name="vv-ml-warmup", daemon=True)
            t.start()
