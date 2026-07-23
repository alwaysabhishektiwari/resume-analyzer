# 🚀 AI Resume Screening SaaS

An AI-powered Resume Screening SaaS that analyzes a candidate's resume against a Job Description (JD) using **Google Gemini AI**. The platform automatically extracts technical skills, identifies skill gaps, calculates an ATS-style match score, and generates an AI-powered hiring verdict with supporting insights.

Built using **React**, **Node.js**, **Express.js**, **PostgreSQL**, and **Gemini AI**, the application streamlines resume screening and helps recruiters quickly identify qualified candidates.

---

## ✨ Features

### 📄 Resume Analysis

- Upload Resume (PDF)
- Paste Job Description
- AI-powered Resume Skill Extraction
- AI-powered Job Description Skill Extraction
- Skill Matching & Gap Analysis
- ATS Match Score Calculation

### 🤖 AI Candidate Evaluation

- AI-generated Hiring Verdict
- Qualified / Almost There / Not Yet
- Three AI-generated evaluation reasons
- Candidate skill compatibility analysis

---

## 🛠 Tech Stack

### Frontend

- React
- TypeScript
- Axios
- CSS

### Backend

- Node.js
- Express.js
- REST APIs
- express-fileupload

### Database

- PostgreSQL

### AI

- Google Gemini AI API

### Utilities

- pdf-parse

---

## 📂 Project Structure

```text
AI-Resume-Screening-SaaS
│
├── client
│   ├── src
│   ├── public
│   └── package.json
│
├── server
│   ├── controllers
│   ├── routes
│   ├── utils
│   ├── uploads
│   ├── index.js
│   └── package.json
│
└── README.md
```

---

## ⚙️ Application Workflow

```text
Upload Resume PDF
        │
        ▼
Extract Resume Text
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
Calculate ATS Match Score
        │
        ▼
Generate AI Hiring Verdict
        │
        ▼
Display Results
```

---

## 📊 Example Output

### Resume Skills

```text
React
Node.js
Express.js
PostgreSQL
Docker
JWT
```

### Job Description Skills

```text
React
Node.js
Docker
AWS
PostgreSQL
```

### Matched Skills

```text
React
Node.js
Docker
PostgreSQL
```

### Missing Skills

```text
AWS
```

### ATS Match Score

```text
80%
```

### Verdict

```text
Qualified
```

---

## 🚀 Getting Started

### Clone Repository

```bash
git clone https://github.com/alwaysabhishektiwari/AI-Resume-Screening-SaaS.git

cd AI-Resume-Screening-SaaS
```

---

## Backend Setup

```bash
cd server
npm install
```

Create a `.env` file

```env
GEMINI_API_KEY=YOUR_GEMINI_API_KEY
```

Run the backend

```bash
npm run dev
```

Backend

```text
http://localhost:5000
```

---

## Frontend Setup

```bash
cd client
npm install
npm run dev
```

Frontend

```text
http://localhost:5173
```

---

## API Endpoint

### Analyze Resume

```http
POST /api/upload
```

#### Request

Multipart Form Data

```text
resume : PDF
jobDescription : String
```

#### Response

```json
{
  "resumeSkills": [],
  "jdSkills": [],
  "matchedSkills": [],
  "missingSkills": [],
  "matchPercentage": 82,
  "verdict": "Qualified",
  "reasons": []
}
```

---

## 📈 ATS Match Score

```text
ATS Score =

Matched Skills
--------------------------- × 100
Required JD Skills
```

---

## 🧠 Verdict Logic

| Match Score | Verdict |
|-------------|----------|
| 80–100% | Qualified |
| 50–79% | Almost There |
| Below 50% | Not Yet |

---

## 🔒 Security

- Environment variables for API keys
- Server-side PDF processing
- Sensitive credentials excluded from Git
- File upload validation

---

## 🔮 Future Enhancements

- User Authentication (JWT)
- Resume History Dashboard
- Multiple Resume Comparison
- Semantic Skill Matching
- Vector Search (pgvector)
- RAG-powered Candidate Analysis
- PDF Report Generation
- Docker Deployment
- Cloud Deployment (AWS / Render / Vercel)

---

## 👨‍💻 Author

**Abhishek Tiwari**

MCA (Artificial Intelligence & Machine Learning)

Backend Developer • AI Enthusiast

GitHub: https://github.com/alwaysabhishektiwari

LinkedIn: https://www.linkedin.com/in/abhishektiwari

---

⭐ If you found this project useful, consider giving it a star.
