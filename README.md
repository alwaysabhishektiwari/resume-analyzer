# 🚀 AI Resume Skill Analyzer

An AI-powered Resume Skill Analyzer that compares a candidate's resume against a Job Description (JD) to evaluate technical skill compatibility.

The application extracts technical skills from both the uploaded resume and the provided job description using Google's Gemini AI, compares them, calculates a match percentage, and generates a hiring verdict with supporting reasons.

This project was developed as part of the Techotlist Full Stack Developer – AI/ML take-home assignment.

---

# Demo

GitHub Repository:

https://github.com/alwaysabhishektiwari/resume-analyzer

---

# Features

## Assignment 1 – Skill Gap Checker

✔ Upload Resume (PDF)

✔ Paste Job Description

✔ AI-based Resume Skill Extraction

✔ AI-based Job Description Skill Extraction

✔ Matched Skills

✔ Missing Skills

✔ Match Percentage

---

## Assignment 2 – AI Fit Verdict

Based on the comparison, the application generates:

- Qualified
- Almost There
- Not Yet

along with three concise reasons explaining the decision.

---

# Example Output

Resume Skills

```
React
TypeScript
Node.js
Express
MongoDB
Docker
```

Job Description Skills

```
React
Node.js
Docker
AWS
Kubernetes
```

Matched Skills

```
React
Node.js
Docker
```

Missing Skills

```
AWS
Kubernetes
```

Match Percentage

```
60%
```

Verdict

```
Almost There
```

Reasons

```
• Strong backend development skills.

• Good experience with Node.js and Docker.

• Missing AWS and Kubernetes experience.
```

---

# Tech Stack

## Frontend

- React
- TypeScript
- Axios
- CSS

---

## Backend

- Node.js
- Express.js

---

## AI

- Google Gemini API

---

## PDF Parsing

- pdf-parse

---

## File Upload

- express-fileupload

---

# Project Structure

```
resume-analyzer
│
├── client
│   ├── src
│   │   ├── App.tsx
│   │   ├── main.tsx
│   │   └── App.css
│   │
│   └── package.json
│
├── server
│   ├── controllers
│   │   └── uploadController.js
│   │
│   ├── routes
│   │   └── upload.js
│   │
│   ├── utils
│   │   ├── pdfReader.js
│   │   └── skillExtractor.js
│   │
│   ├── uploads
│   ├── index.js
│   └── package.json
│
└── README.md
```

---

# Workflow

```
Upload Resume PDF
          │
          ▼
Extract Text from PDF
          │
          ▼
Gemini AI extracts Resume Skills
          │
          ▼
Gemini AI extracts JD Skills
          │
          ▼
Compare Skills
          │
          ▼
Calculate Match %
          │
          ▼
Generate Verdict
          │
          ▼
Display Result
```

---

# Installation

## Clone Repository

```bash
git clone https://github.com/alwaysabhishektiwari/resume-analyzer.git
```

```
cd resume-analyzer
```

---

# Backend Setup

```
cd server
```

Install dependencies

```bash
npm install
```

Create a `.env` file inside the `server` directory.

```
GEMINI_API_KEY=YOUR_GEMINI_API_KEY
```

Start backend

```bash
npm run dev
```

Backend runs on

```
http://localhost:5000
```

---

# Frontend Setup

```
cd client
```

Install dependencies

```bash
npm install
```

Run frontend

```bash
npm run dev
```

Frontend runs on

```
http://localhost:5173
```

---

# API Endpoint

## Upload Resume

```
POST /api/upload
```

### Request

Multipart Form Data

```
resume : PDF file

jobDescription : string
```

---

### Response

```json
{
  "resumeSkills": [],
  "jdSkills": [],
  "matchedSkills": [],
  "missingSkills": [],
  "matchPercentage": 75,
  "verdict": "Almost There",
  "reasons": []
}
```

---

# Match Calculation

```
Match Percentage

=

Matched Skills
------------------------- × 100
Total JD Skills
```

---

# Verdict Logic

| Match % | Verdict |
|----------|----------|
| 80% - 100% | Qualified |
| 50% - 79% | Almost There |
| Below 50% | Not Yet |

---

# Assumptions

- Resume is uploaded in PDF format.
- AI extracts only technical skills.
- Comparison is case-insensitive.
- Duplicate skills are ignored.
- Match percentage is based only on required technical skills.

---

# Trade-offs

- AI responses may vary slightly depending on prompt interpretation.
- Matching currently relies on exact skill names and does not include synonym mapping (e.g., "JS" vs "JavaScript").
- Soft skills are intentionally excluded from scoring to focus on technical fit.

---

# Future Improvements

- ATS-style resume score
- Semantic skill matching (e.g., ReactJS ≈ React)
- Skill categorization (Frontend, Backend, Cloud, DevOps)
- PDF report generation
- Authentication
- Resume history
- Multiple resume comparison
- Deploy frontend and backend
- Docker support

---

# Security

- API keys are stored using environment variables.
- Sensitive credentials are excluded from version control.
- Uploaded files are processed server-side and are not permanently stored.

---

# Author

**Abhishek Tiwari**

MCA (Artificial Intelligence & Machine Learning)

Backend Developer | Full Stack Developer | AI Enthusiast

GitHub

https://github.com/alwaysabhishektiwari

---

# Assignment Status

## Assignment 1

✅ Resume Upload

✅ AI Skill Extraction

✅ Skill Matching

✅ Missing Skills

✅ Match Percentage

---

## Assignment 2

✅ AI Verdict

✅ Three Reasons

✅ End-to-End Integration

---

Thank you for reviewing my submission.
