from app.services.news_service import fetch_disaster_news

news = fetch_disaster_news()

print(news)