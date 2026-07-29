import os
import json
import re
from PIL import Image
from dotenv import load_dotenv
from google import genai

load_dotenv()

client = genai.Client(
    api_key=os.getenv("GEMINI_API_KEY")
)


def analyze_image(image_path: str):

    image = Image.open(image_path)

    prompt = """
You are an AI Disaster Management Assistant.

Analyze the uploaded disaster image.

Return ONLY valid JSON in this format:

{
    "disaster_type": "",
    "severity": "",
    "summary": "",
    "recommendation": ""
}

Do not return markdown.
Do not return explanation.
Only JSON.
"""

    response = client.models.generate_content(
    model="gemini-flash-latest",
    contents=[prompt, image],
     )

    text = response.text.strip()

    text = re.sub(r"```json", "", text)
    text = re.sub(r"```", "", text)
    text = text.strip()

    return json.loads(text)