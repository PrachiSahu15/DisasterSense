import re
import spacy


# Load English NLP model
nlp = spacy.load("en_core_web_sm")


DISASTER_KEYWORDS = {
    "flood": [
        "flood",
        "flooding",
        "waterlogging",
        "heavy rainfall",
        "inundation",
    ],
    "fire": [
        "fire",
        "wildfire",
        "forest fire",
        "blaze",
        "burning",
    ],
    "earthquake": [
        "earthquake",
        "quake",
        "tremor",
        "seismic",
    ],
    "cyclone": [
        "cyclone",
        "hurricane",
        "typhoon",
        "storm",
    ],
    "landslide": [
        "landslide",
        "mudslide",
        "rockslide",
    ],
    "tsunami": [
        "tsunami",
        "tidal wave",
    ],
    "drought": [
        "drought",
        "water shortage",
        "water scarcity",
    ],
}


def clean_text(text: str) -> str:
    """
    Remove unnecessary whitespace and normalize text.
    """

    if not text:
        return ""

    text = re.sub(r"\s+", " ", text)

    return text.strip()


def extract_entities(text: str):
    """
    Extract named entities using spaCy.
    """

    doc = nlp(text)

    entities = []

    for entity in doc.ents:
        entities.append({
            "text": entity.text,
            "label": entity.label_,
        })

    return entities


def extract_locations(text: str):
    """
    Extract geographical locations from text.
    """

    doc = nlp(text)

    locations = []

    for entity in doc.ents:
        if entity.label_ in ["GPE", "LOC", "FAC"]:
            locations.append(entity.text)

    return list(dict.fromkeys(locations))


def extract_keywords(text: str):
    """
    Extract meaningful keywords from the text.
    """

    doc = nlp(text)

    keywords = []

    for token in doc:

        if (
            token.is_alpha
            and not token.is_stop
            and not token.is_punct
            and len(token.text) > 2
        ):
            keywords.append(token.lemma_.lower())

    return list(dict.fromkeys(keywords))
def is_disaster_relevant(text: str) -> bool:
    """
    Determine whether a news item is relevant to
    disaster and emergency management.
    """

    if not text:
        return False

    text_lower = text.lower()

    # Strong disaster-related terms
    disaster_terms = [
        "flood",
        "flooding",
        "flash flood",
        "waterlogging",
        "heavy rainfall",
        "inundation",

        "earthquake",
        "earthquake tremor",
        "seismic",
        "quake",

        "cyclone",
        "hurricane",
        "typhoon",
        "tropical storm",

        "landslide",
        "mudslide",
        "rockslide",

        "tsunami",

        "drought",
        "water scarcity",
        "water shortage",

        "wildfire",
        "forest fire",
        "fire outbreak",

        "disaster",
        "natural disaster",
        "emergency",
        "evacuation",
        "evacuated",
        "evacuate",

        "relief operation",
        "rescue operation",
        "rescue teams",
        "emergency response",

        "storm surge",
        "extreme weather",
        "severe weather",

        "heatwave",
        "heat wave",

        "avalanche",
        "volcanic eruption",
    ]

    return any(
        term in text_lower
        for term in disaster_terms
    )

def classify_disaster(text: str):
    """
    Detect possible disaster type using predefined keywords.
    """

    text_lower = text.lower()

    detected_types = []

    for disaster_type, keywords in DISASTER_KEYWORDS.items():

        for keyword in keywords:

            if keyword in text_lower:
                detected_types.append(disaster_type)
                break

    return list(dict.fromkeys(detected_types))


def analyze_text(text: str):
    """
    Complete NLP analysis pipeline.
    """

    cleaned_text = clean_text(text)

    if not cleaned_text:
        return {
            "text": "",
            "disaster_types": [],
            "locations": [],
            "keywords": [],
            "entities": [],
        }

    return {
        "text": cleaned_text,
        "disaster_types": classify_disaster(cleaned_text),
        "locations": extract_locations(cleaned_text),
        "keywords": extract_keywords(cleaned_text),
        "entities": extract_entities(cleaned_text),
    }