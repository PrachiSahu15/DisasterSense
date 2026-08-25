import os
import json
from dotenv import load_dotenv
from google import genai

load_dotenv()

client = genai.Client(
    api_key=os.getenv("GEMINI_API_KEY")
)


def analyze_disaster(description: str):

    prompt = f"""
You are an AI disaster management assistant.

Analyze this disaster report.

Report:
{description}

Return ONLY valid JSON.

Format:
{{
    "disaster_type": "",
    "severity": "",
    "summary": "",
    "recommendation": ""
}}

Do not use markdown.
Do not use ```json.
Return only the JSON object.
"""

    response = client.models.generate_content(
        model="gemini-2.5-flash",
        contents=prompt,
    )

    text = response.text.strip()

    if text.startswith("```"):
        text = (
            text.replace("```json", "")
            .replace("```", "")
            .strip()
        )

    return json.loads(text)

def analyze_intelligence_item(
    text: str,
    disaster_types: list[str],
    locations: list[str],
    keywords: list[str],
):
    """
    Analyze an intelligence item using Gemini 2.5 Flash.

    NLP provides the extracted signals, while Gemini
    performs contextual disaster assessment.
    """

    prompt = f"""
You are an emergency disaster intelligence analyst.

Analyze the following disaster-related information.

TEXT:
{text}

NLP DETECTED DISASTER TYPES:
{disaster_types}

NLP DETECTED LOCATIONS:
{locations}

NLP KEYWORDS:
{keywords}

Return ONLY valid JSON in exactly this structure:

{{
    "disaster_type": "Flood",
    "severity": "Low",
    "confidence": 0.0,
    "summary": "Short factual summary.",
    "recommendation": "Practical emergency recommendation."
}}

Rules:

1. disaster_type must be one of:
   Flood, Fire, Earthquake, Cyclone, Landslide,
   Tsunami, Drought, Other

2. severity must be one of:
   Low, Moderate, High, Critical

3. confidence must be a number between 0 and 1.

4. Use the NLP information as supporting evidence.

5. Do not invent a location or event that is not present
   in the supplied information.

6. Keep the summary concise and factual.

7. Give a practical emergency recommendation.

8. Return JSON only. Do not use Markdown.
"""

    # -------------------------------------------------
    # IMPORTANT:
    # Use the same Gemini client/model configuration
    # already present in this file.
    # -------------------------------------------------

    response = client.models.generate_content(
        model="gemini-2.5-flash",
        contents=prompt,
    )

    response_text = response.text.strip()

    # Remove accidental Markdown JSON fences
    if response_text.startswith("```"):
        response_text = response_text.replace("```json", "")
        response_text = response_text.replace("```", "")
        response_text = response_text.strip()

    import json

    try:
        result = json.loads(response_text)
    except json.JSONDecodeError:
        result = {
            "disaster_type": "Other",
            "severity": "Unknown",
            "confidence": 0.0,
            "summary": response_text,
            "recommendation": "Verify the information through an official emergency source."
        }

    return result