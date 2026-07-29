from fastapi import APIRouter
import feedparser

router = APIRouter(
    prefix="/ai",
    tags=["AI Mission"]
)

RSS_FEEDS = [
    "https://rss.cnn.com/rss/edition.rss",
    "https://feeds.bbci.co.uk/news/world/rss.xml",
    "https://reliefweb.int/rss.xml",
]

KEYWORDS = [
    "flood",
    "fire",
    "earthquake",
    "cyclone",
    "storm",
    "landslide",
    "disaster",
]

@router.get("/news")
def disaster_news():

    articles = []

    for url in RSS_FEEDS:

        feed = feedparser.parse(url)

        for entry in feed.entries:

            title = entry.title

            if any(
                word.lower() in title.lower()
                for word in KEYWORDS
            ):

                articles.append({

                    "title": title,

                    "link": entry.link,

                    "published": entry.get(
                        "published",
                        ""
                    )

                })

    return articles[:25]