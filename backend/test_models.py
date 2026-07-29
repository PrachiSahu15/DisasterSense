from google import genai
from dotenv import load_dotenv
import os

load_dotenv()

client = genai.Client(api_key=os.getenv("GEMINI_API_KEY"))

models = [
    "gemini-flash-latest",
    "gemini-2.5-flash-lite",
    "gemini-2.0-flash",
    "gemini-2.0-flash-lite",
]

for model_name in models:
    try:
        response = client.models.generate_content(
            model=model_name,
            contents="Say hello"
        )
        print(f"✅ {model_name} works")
    except Exception as e:
        print(f"❌ {model_name} -> {e}")