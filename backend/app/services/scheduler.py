from apscheduler.schedulers.background import BackgroundScheduler

from app.services.sync_service import SyncService

scheduler = BackgroundScheduler()


def run_sync():
    print("\nStarting Disaster Sync...")
    count = SyncService.sync_news()
    print(f"Processed {count} incidents.\n")


def start_scheduler():
    scheduler.add_job(
        run_sync,
        "interval",
        minutes=10,
        id="news_sync",
        replace_existing=True,
    )

    scheduler.start()

    print("Scheduler Started")