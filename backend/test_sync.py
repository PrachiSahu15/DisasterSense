from app.services.sync_service import SyncService
from app.models import User, Incident
from app.services.sync_service import SyncService

count = SyncService.sync_news()

print(f"\nProcessed {count} incidents")