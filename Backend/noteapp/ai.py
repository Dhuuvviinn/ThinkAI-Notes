# noteapp/ai.py
import json
from openai import OpenAI
from django.conf import settings

SYSTEM = """
Return STRICT JSON only:
{
  "title": string,
  "body": string,
  "category": "BUSINESS"|"PERSONAL"|"IMPORTANT"
}
Rules:
- title 3–8 words
- body 2–6 lines
- category default PERSONAL
"""

def generate_note(message: str) -> dict:
    client = OpenAI(api_key=settings.OPENAI_API_KEY)
    r = client.chat.completions.create(
        model="gpt-4.1-mini",
        messages=[
            {"role": "system", "content": SYSTEM},
            {"role": "user", "content": message},
        ],
        temperature=0.2,
    )

    return json.loads(r.choices[0].message.content)
