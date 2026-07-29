from app.services.news_service import NewsService
from app.services.incident_enricher import IncidentEnricher
from app.services.database_sync import DatabaseSync


class SyncService:

    @staticmethod
    def sync_news():

        articles = NewsService.fetch_news()

        total = 0

        for article in articles:

            incident = IncidentEnricher.enrich(
                article["title"],
                article.get("description", "")
            )

            incident["title"] = article["title"]

            DatabaseSync.save_incident(incident)

            total += 1

        return total