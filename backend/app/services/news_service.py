import os
import requests
from dotenv import load_dotenv

load_dotenv()

NEWS_API_KEY = os.getenv("NEWS_API_KEY")

BASE_URL = "https://newsapi.org/v2/everything"

DISASTER_KEYWORDS = (
    "earthquake OR flood OR wildfire OR cyclone "
    "OR landslide OR tsunami OR disaster OR fire"
)


class NewsService:

    def __init__(self):
        self.api_key = NEWS_API_KEY
        self.base_url = BASE_URL

    def fetch_news(self):
        if not self.api_key:
            raise ValueError("NEWS_API_KEY is not configured in .env")

        params = {
            "q": DISASTER_KEYWORDS,
            "language": "en",
            "sortBy": "publishedAt",
            "pageSize": 20,
            "apiKey": self.api_key,
        }

        response = requests.get(
            self.base_url,
            params=params,
            timeout=10
        )

        response.raise_for_status()

        data = response.json()

        articles = []

        for article in data.get("articles", []):
            articles.append({
                "title": article.get("title"),
                "description": article.get("description"),
                "url": article.get("url"),
                "image": article.get("urlToImage"),
                "source": article.get("source", {}).get("name"),
                "published_at": article.get("publishedAt"),
            })

        return articles


def fetch_disaster_news():
    service = NewsService()
    return service.fetch_news()