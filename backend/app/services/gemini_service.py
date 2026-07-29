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