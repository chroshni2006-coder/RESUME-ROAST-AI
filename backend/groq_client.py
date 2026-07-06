import os
from groq import Groq
from dotenv import load_dotenv

load_dotenv()

client = Groq(
    api_key=os.getenv("GROQ_API_KEY")
)


def analyze_resume(resume_text, job_role):

    prompt = f"""
You are a professional ATS Resume Reviewer.

Analyze the following resume for the role of:

{job_role}

Generate the following report:

1. Estimated ATS Score (/100)

2. Strengths

3. Weaknesses

4. Missing Skills

5. Grammar Review

6. Project Improvement Suggestions

7. Overall Feedback

Resume:

{resume_text}
"""

    response = client.chat.completions.create(
        model="llama-3.3-70b-versatile",
        messages=[
            {
                "role": "user",
                "content": prompt
            }
        ],
        temperature=0.3
    )

    return response.choices[0].message.content