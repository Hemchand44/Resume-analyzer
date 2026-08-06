<div align="center">

# 📊 Resume Analyzer

### AI-Powered Resume Optimization for Job Seekers

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Vercel-black?style=for-the-badge&logo=vercel)](https://resume-analyzer.vercel.app)
[![Backend](https://img.shields.io/badge/Backend-Render-46E3B7?style=for-the-badge&logo=render)](https://resume-analyzer-api.onrender.com)
[![MongoDB](https://img.shields.io/badge/Database-MongoDB%20Atlas-47A248?style=for-the-badge&logo=mongodb)](https://cloud.mongodb.com)
[![License](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)](LICENSE)

**Upload your resume. Paste a job description. Get honest, ATS-friendly improvements powered by Google Gemini AI — without fabricating skills you don't have.**

</div>

---

## ✨ Features

- 📄 **PDF Resume Upload** — Upload your resume in PDF format instantly
- 🤖 **AI-Powered Analysis** — Google Gemini API analyzes your resume against any job description
- 📈 **ATS Match Score** — Get a percentage score showing how well your resume matches the JD
- 🔍 **Missing Keywords** — Identifies important skills and keywords absent from your resume
- ✏️ **Bullet Point Improvements** — Side-by-side before/after suggestions for weak bullet points
- 📝 **Improved Resume** — Generates a fully rewritten, ATS-optimized version of your resume
- 📊 **Live Stats** — Real-time counters updated as users analyze resumes and submit reviews
- ⭐ **User Reviews** — Animated star rating system with score improvement tracking

---

## 🛠 Tech Stack

| Layer | Technology |
|---|---|
| **Frontend** | React.js 19, Vite, Tailwind CSS 3 |
| **Backend** | Node.js, Express.js 5 |
| **Database** | MongoDB Atlas + Mongoose |
| **AI** | Google Gemini API (`@google/genai`) |
| **File Handling** | Multer (upload), pdf-parse (extraction) |
| **Deployment** | Vercel (frontend), Render (backend) |

---

## 📁 Project Structure

```
resume-analyzer/
├── client/                        # React frontend (Vite)
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx         # Navigation bar
│   │   │   ├── HeroSection.jsx    # Landing page with upload card
│   │   │   ├── StatsSection.jsx   # Live stats + review modal
│   │   │   ├── HowItWorks.jsx     # Steps explanation
│   │   │   ├── AboutSection.jsx   # Project info & tech stack
│   │   │   ├── ResultsPage.jsx    # Full analysis results
│   │   │   ├── ResultsDashboard.jsx
│   │   │   ├── ResumeUpload.jsx   # File input component
│   │   │   ├── JDInput.jsx        # Job description textarea
│   │   │   └── LoadingScreen.jsx  # Analysis loading state
│   │   ├── App.jsx                # Root component + routing logic
│   │   ├── main.jsx
│   │   └── index.css
│   ├── .env                       # Local env (VITE_API_URL)
│   ├── .env.production            # Production env
│   └── package.json
│
├── server/                        # Express backend
│   ├── models/
│   │   ├── Analysis.js            # Resume analysis schema
│   │   ├── Stats.js               # Global counters (resumes analyzed, etc.)
│   │   └── Review.js              # User ratings & feedback
│   ├── routes/
│   │   ├── analyze.js             # POST /api/analyze (main analysis route)
│   │   └── stats.js               # GET/POST /api/stats, /api/review
│   ├── utils/
│   │   ├── pdfParser.js           # PDF text extraction
│   │   └── llmService.js          # Gemini API integration
│   ├── uploads/                   # Temporary PDF storage
│   ├── server.js                  # Express app entry point
│   ├── .env                       # Server secrets (not committed)
│   └── package.json
```

---

## 🚀 Getting Started (Local)

### Prerequisites

- Node.js v18+
- MongoDB Atlas account (or local MongoDB)
- Google Gemini API key → [Get one here](https://aistudio.google.com/app/apikey)

### 1. Clone the repository

```bash
git clone https://github.com/Hemchand44/resume-analyzer.git
cd resume-analyzer
```

### 2. Setup Backend

```bash
cd server
npm install
```

Create a `.env` file inside `server/`:

```env
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/?appName=Cluster0
GEMINI_API_KEY=your_gemini_api_key_here
PORT=5000
FRONTEND_URL=http://localhost:5173
```

Start the server:

```bash
npm run dev        # with nodemon (hot reload)
# or
npm start          # production mode
```

Server runs at → `http://localhost:5000`

### 3. Setup Frontend

```bash
cd ../client
npm install
```

Create a `.env` file inside `client/`:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

Frontend runs at → `http://localhost:5173`

---

## 🔌 API Reference

### `POST /api/analyze`
Analyzes a resume PDF against a job description.

| | |
|---|---|
| **Body** | `multipart/form-data` |
| `resume` | PDF file |
| `jobDescription` | String |

**Response:**
```json
{
  "matchScore": 72,
  "missingKeywords": ["Docker", "CI/CD", "REST APIs"],
  "weakBullets": [
    { "original": "Worked on backend", "suggested": "Built RESTful APIs using Node.js serving 10K+ daily requests" }
  ],
  "improvedResume": "... full rewritten resume text ..."
}
```

---

### `GET /api/stats`
Returns live platform statistics.

**Response:**
```json
{
  "resumesAnalyzed": 1284,
  "jobOpportunities": 50000,
  "usersImprovedPercent": 87,
  "avgRating": "4.8",
  "totalReviews": 342
}
```

---

### `POST /api/review`
Submit a user rating and score improvement feedback.

```json
{
  "rating": 5,
  "scoreImproved": true,
  "comment": "Went from 42% to 78% match after applying suggestions!"
}
```

---

### `PATCH /api/stats/jobs`
*(Admin only)* Manually update the job opportunities counter.

```json
{ "count": 55000 }
```

---

## 🌐 Deployment

### Frontend → [Vercel](https://vercel.com)

| Setting | Value |
|---|---|
| Root Directory | `client` |
| Build Command | `npm run build` |
| Output Directory | `dist` |
| Env Variable | `VITE_API_URL=https://your-backend.onrender.com/api` |

### Backend → [Render](https://render.com)

| Setting | Value |
|---|---|
| Root Directory | `server` |
| Build Command | `npm install` |
| Start Command | `npm start` |
| Env Variables | `MONGO_URI`, `GEMINI_API_KEY`, `PORT`, `FRONTEND_URL` |

> **⚠️ MongoDB Atlas:** Set Network Access → `0.0.0.0/0` to allow Render's dynamic IPs.

> **💡 Tip:** Render's free tier sleeps after 15 min of inactivity. Use [UptimeRobot](https://uptimerobot.com) to ping your backend every 10 minutes for free.

---

## 📸 Screenshots

> *(Add screenshots of Hero section, Results page, and Stats section here)*

---

## 🗺 Roadmap

- [ ] User authentication (save analysis history)
- [ ] Multiple JD comparison
- [ ] PDF export of improved resume
- [ ] LinkedIn profile analysis
- [ ] Email notifications with tips

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

1. Fork the repository
2. Create your feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'Add amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

---

## 👨‍💻 Author

**Hemchand Prajapati**

[![GitHub](https://img.shields.io/badge/GitHub-Hemchand44-181717?style=flat&logo=github)](https://github.com/Hemchand44)
[![Email](https://img.shields.io/badge/Email-prajapatihemchand3@gmail.com-EA4335?style=flat&logo=gmail)](mailto:prajapatihemchand3@gmail.com)

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).

---

<div align="center">
Made with ❤️ by Hemchand &nbsp;|&nbsp; Powered by Google Gemini AI
</div>
