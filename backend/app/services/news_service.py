from pathlib import Path
from dotenv import load_dotenv
from newsapi import NewsApiClient
import os

BASE_DIR = Path(__file__).resolve().parents[2]
load_dotenv(BASE_DIR / ".env")

API_KEY = os.getenv("NEWS_API_KEY")

print("ENV FILE:", BASE_DIR / ".env")
print("API KEY LOADED:", API_KEY is not None)

newsapi = NewsApiClient(api_key=API_KEY)


class NewsService:

    @staticmethod
    def fetch_news():

        try:
            articles = newsapi.get_everything(
                q=(
                    '(earthquake OR flood OR cyclone OR landslide OR wildfire OR fire OR '
                    '"road accident" OR explosion OR collapse OR tsunami) AND India'
                ),
                language="en",
                sort_by="publishedAt",
                page_size=50,
            )

            keywords = [
                "earthquake",
                "flood",
                "cyclone",
                "landslide",
                "wildfire",
                "fire",
                "accident",
                "collapse",
                "explosion",
                "tsunami",
            ]

            filtered = []

            for article in articles["articles"]:
                text = (
                    (article.get("title") or "") + " " +
                    (article.get("description") or "")
                ).lower()

                if any(word in text for word in keywords):
                    filtered.append(article)

            return filtered

        except Exception as e:
            print("News API Error:", e)
            return []