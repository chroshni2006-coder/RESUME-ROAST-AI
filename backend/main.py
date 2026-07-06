from fastapi import FastAPI, UploadFile, File, Form
from fastapi.middleware.cors import CORSMiddleware

from backend.pdf_reader import extract_text
from backend.groq_client import analyze_resume

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.post("/upload")
async def upload_resume(
    file: UploadFile = File(...),
    job_role: str = Form(...)
):

    resume_text = extract_text(file.file)

    ai_response = analyze_resume(
        resume_text,
        job_role
    )

    return {
        "analysis": ai_response
    }