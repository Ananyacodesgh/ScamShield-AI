# ScamShield AI 
### AI-Powered Internship Scam Detection Platform

ScamShield AI is a full-stack web application designed to help students and job seekers identify potentially fraudulent internship opportunities.

The application analyzes internship descriptions using Google's Gemini AI model and evaluates suspicious patterns such as unrealistic salary promises, registration fees, guaranteed placements, misleading claims, and suspicious recruitment practices.

Its goal is to promote safer internship searches by helping users make more informed decisions.

---

## Key Features

- **AI-Powered Scam Detection:** Analyzes internship descriptions using Google's Gemini AI.
- **Risk Score:** Generates a risk score out of 100 to indicate the potential risk associated with a listing.
- **Risk Classification:** Categorizes listings into risk levels such as Low, Medium, and High.
- **Suspicious Pattern Detection:** Highlights warning signs and potentially misleading statements.
- **AI Recommendations:** Provides recommendations based on the analysis.
- **Verification Checklist:** Suggests practical steps to independently verify internship opportunities.
- **Analysis History:** Stores previous analyses in a PostgreSQL database.
- **Shared History:** Allows saved analysis history to be accessed across devices.
- **Individual Deletion:** Allows users to delete specific analysis records.
- **Bulk Deletion:** Provides a protected option to clear all saved analysis records.
- **Sample Listing:** Includes a sample internship description for testing.

---

## Technology Stack

| Component | Technology |
|---|---|
| Frontend | React.js |
| Build Tool | Vite |
| Backend | Python, FastAPI |
| AI Integration | Google Gemini API |
| Database | PostgreSQL |
| Database Hosting | Neon |
| ORM | SQLAlchemy |
| Frontend Deployment | Vercel |
| Backend Deployment | Vercel |
| Version Control | Git and GitHub |

---

## Application Architecture

ScamShield AI follows a frontend-backend architecture.

```text
              USER
                |
                v
        REACT + VITE FRONTEND
                |
                | REST API Requests
                v
          FASTAPI BACKEND
                |
          +-----+------+
          |            |
          v            v
      GEMINI AI    POSTGRESQL
          |            |
          v            v
     AI ANALYSIS   SAVED HISTORY
          |            |
          +-----+------+
                |
                v
        ANALYSIS RESULTS
                |
                v
        REACT FRONTEND
                |
                v
              USER
```

### How It Works

1. The user pastes an internship description into the application.
2. The React frontend sends the listing to the FastAPI backend.
3. The backend processes the request and communicates with Google's Gemini AI.
4. Gemini evaluates the listing and identifies suspicious indicators.
5. The backend returns the analysis, including risk score, findings, recommendations, and verification steps.
6. The analysis is stored in PostgreSQL.
7. The frontend displays the results and makes the saved analysis available in history.

---

## Project Structure

```text
ScamShield/
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   │
│   ├── public/
│   ├── package.json
│   ├── vite.config.js
│   └── index.html
│
├── backend/
│   ├── app.py
│   ├── database.py
│   ├── models.py
│   └── requirements.txt
│
└── README.md
```

---

## Getting Started

### Prerequisites

Make sure you have the following installed:

- Node.js and npm
- Python 3.10+
- PostgreSQL database or a Neon PostgreSQL database
- Google Gemini API key
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/Ananyacodesgh/ScamShield-AI.git

cd ScamShield-AI
```

### 2. Set Up the Backend

Navigate to the backend directory:

```bash
cd backend
```

Create a virtual environment:

```bash
python -m venv venv
```

Activate it on Windows:

```bash
venv\Scripts\activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Create a `.env` file inside the backend directory and configure:

```env
GEMINI_API_KEY=your_gemini_api_key
DATABASE_URL=your_postgresql_connection_string
HISTORY_DELETE_TOKEN=your_private_deletion_token
```

**Important:** Never upload your `.env` file or expose API keys and database credentials on GitHub.

Start the backend:

```bash
uvicorn app:app --reload
```

Backend development URL:

```text
http://127.0.0.1:8000
```

API documentation:

```text
http://127.0.0.1:8000/docs
```

### 3. Set Up the Frontend

Open another terminal and navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file in the frontend directory:

```env
VITE_API_URL=http://127.0.0.1:8000
```

Start the frontend:

```bash
npm run dev
```

Open the local development URL displayed in your terminal, usually:

```text
http://localhost:5173
```

---

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/analyze` | Analyze an internship listing |
| GET | `/history` | Retrieve saved analysis history |
| DELETE | `/history/{analysis_id}` | Delete an individual analysis |
| DELETE | `/history` | Delete all saved analyses |

The deletion endpoints require the private `X-History-Delete-Token` request header.

---

## Deployment

The application is deployed using Vercel.

- **Frontend:** https://scam-shield-ai-nxb6.vercel.app/
- **Backend:** https://scamshield-ai-backend-tau.vercel.app/
- **GitHub Repository:** https://github.com/Ananyacodesgh/ScamShield-AI

The frontend communicates with the deployed FastAPI backend through the configured API URL.

---

## Security and Limitations

- API credentials and database connection strings must be stored as environment variables.
- History is currently shared across visitors and devices; it is not separated by individual user accounts.
- History deletion is protected by a private deletion token.
- AI-generated risk scores are indicative, not definitive proof of fraud.
- Users should independently verify recruiters, organizations, official websites, and internship offers before sharing personal information or making payments.
- The application does not guarantee detection of every fraudulent listing.

---

## Future Enhancements

- User authentication and personalized analysis history.
- Resume and job-description compatibility analysis.
- Automated verification of company websites and recruiter details.
- Browser extension for real-time internship listing analysis.
- Fraud pattern detection using a larger dataset.
- Analytics dashboard showing common internship scam patterns.
- Support for multiple languages.

---

## Author

**Developed as a full-stack AI project.**

ScamShield AI aims to make internship searches safer through artificial intelligence, automated risk analysis, and awareness of common recruitment scams.

---

## License

This project is intended for educational and demonstration purposes.
