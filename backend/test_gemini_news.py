import json
from app.services.news_service import NewsService
from app.services.incident_enricher import IncidentEnricher

articles = NewsService.fetch_news()

print(f"\nFound {len(articles)} articles\n")

for i, article in enumerate(articles):
    print(f"{i}. {article['title']}")

print("\n------------------------------------\n")

article = articles[0]

incident = IncidentEnricher.enrich(
    article["title"],
    article.get("description", "")
)

print(json.dumps(incident, indent=4))