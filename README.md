# Resume Roast AI

## About the Project

Resume Roast AI is a simple AI-powered web application that reviews a resume and provides useful feedback. Users can upload their resume in PDF format, choose a job role, and receive an AI-generated analysis.

The application reviews the resume and provides suggestions to improve it, including strengths, weaknesses, missing skills, grammar improvements, project suggestions, and an estimated ATS score.

This project was built to learn full-stack web development while working with AI APIs.

---

## Features

- Upload resume in PDF format
- AI-powered resume analysis
- Estimated ATS score
- Strengths and weaknesses
- Missing skills based on the selected job role
- Grammar and writing suggestions
- Project improvement recommendations
- Overall feedback

---

## Technologies Used

### Frontend
- HTML
- CSS
- JavaScript

### Backend
- Python
- FastAPI
- Uvicorn

### AI
- Groq API

### Libraries
- pypdf
- python-dotenv
- python-multipart

---

## Project Structure

```
Resume-Roast-AI
│
├── backend
│   ├── main.py
│   ├── groq_client.py
│   ├── pdf_reader.py
│   └── prompts.py
│
├── frontend
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── .env
├── .gitignore
├── requirements.txt
└── README.md
```

---

## How to Run

1. Clone the repository

```bash
git clone <repository-url>
```

2. Move into the project folder

```bash
cd Resume-Roast-AI
```

3. Create a virtual environment

```bash
python -m venv venv
```

4. Activate the virtual environment

**Windows**

```bash
venv\Scripts\activate
```

5. Install the required packages

```bash
pip install -r requirements.txt
```

6. Create a `.env` file in the project folder and add your Groq API key

```env
GROQ_API_KEY=your_groq_api_key
```

7. Start the backend server

```bash
uvicorn backend.main:app --reload
```

8. Open `frontend/index.html` using Live Server (or your browser) and upload a resume to begin the analysis.

---

## Future Improvements

- Better UI design
- Progress bar for ATS score
- Support for more resume formats
- Downloadable analysis report
- Better formatting of AI responses

---

## Learning Outcome

Through this project, I learned how to:
- Build a frontend using HTML, CSS, and JavaScript
- Create REST APIs using FastAPI
- Handle file uploads
- Extract text from PDF files
- Connect a frontend with a Python backend
- Integrate the Groq API into a web application
