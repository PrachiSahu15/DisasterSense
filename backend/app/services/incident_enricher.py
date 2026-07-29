import json

from app.services.gemini_service import client


class IncidentEnricher:

    @staticmethod
    def enrich(title, description):

        prompt = f"""
You are an expert disaster management analyst.

Analyze the following disaster-related news article and extract structured information.

IMPORTANT RULES:
- Return ONLY valid JSON.
- Do NOT use markdown.
- Do NOT wrap the response in ```json.
- Do NOT explain anything.
- If a field is unknown, return an empty string "".
- Severity must be one of:
  Critical
  High
  Moderate
  Low

News Title:
{title}

News Description:
{description}

Return exactly this JSON format:

{{
  "type": "",
  "state": "",
  "city": "",
  "severity": "",
  "summary": "",
  "recommendation": ""
}}
"""

        try:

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

            incident = json.loads(text)

            return incident

        except Exception as e:

            print("Gemini Parsing Error:", e)

            try:
                print("Gemini Response:")
                print(response.text)
            except Exception:
                pass

            return {
                "type": "Unknown",
                "state": "",
                "city": "",
                "severity": "Unknown",
                "summary": description if description else title,
                "recommendation": ""
            }