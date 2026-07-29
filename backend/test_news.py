from app.services.news_service import NewsService

articles = NewsService.fetch_news()

print(f"Found {len(articles)} news articles\n")

for article in articles[:5]:
    print("-" * 80)
    print("Title:", article["title"])
    print("Source:", article["source"]["name"])
    print("Published:", article["publishedAt"])
    print("URL:", article["url"])