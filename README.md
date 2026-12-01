# 🎓 ClgWise — AI-Powered College Discovery & Admission Guidance

<p align="center">
  <strong>Make smarter engineering college decisions with data-driven insights and AI-powered guidance.</strong>
</p>

<p align="center">
  <a href="https://clg-wise.vercel.app/">🌐 Live Demo</a> •
  <a href="https://github.com/Kartikp12/ClgWise">💻 GitHub Repository</a>
</p>

---

## 📌 About ClgWise

**ClgWise** is an AI-powered college discovery and admission guidance platform built for students exploring engineering colleges in Maharashtra through MHT-CET.

Choosing the right engineering college can be confusing. Students need to understand historical cutoffs, available branches, college options, admission categories, and career opportunities.

ClgWise brings these resources together in one platform.

Students can explore colleges, inspect historical admission data, compare institutions, and get AI-powered assistance for admission-related and career-related questions.

## ✨ Key Features

### 1. 🎯 Personalized College Discovery
- Enter your MHT-CET percentile or expected percentile.
- Provide category and preferred engineering branches.
- Add relevant admission profile details.
- Explore college options based on your profile and available admission data.

### 2. 🏫 Explore All Colleges
- Browse the college directory.
- Search using college name or institute code.
- Filter colleges based on cutoff data availability.
- Sort colleges alphabetically or by institute code.
- Navigate through paginated college listings.

### 3. 📊 College Comparison
- Select and compare 2–3 engineering colleges.
- Compare available branches and institute information.
- View branch-wise GOPENS historical cutoff comparisons.
- Get AI-generated comparative analysis based on supplied dataset information.

### 4. 📖 Detailed College Information
- Dedicated page for individual colleges.
- Institute name and institute code.
- Available engineering courses and branches.
- Historical cutoff records across available categories.
- Merit numbers and percentile information.
- Dataset source and admission disclaimer.

### 5. 🤖 AI Admission Assistant
An interactive AI assistant designed for Maharashtra engineering admission queries.

- Ask questions about MHT-CET.
- Understand CAP admission terminology and processes.
- Ask about historical college cutoffs.
- Get admission-related explanations.
- Chat in English, Marathi, and Marathi-English.
- Conversation history within the current chat session.

### 6. 🧭 AI Branch & Career Guidance

Explore engineering disciplines and understand possible career directions.

Four guidance modes:

- **Explore Branch:** Understand a particular engineering branch.
- **Compare Branches:** Compare 2–4 engineering disciplines.
- **Career Paths:** Explore potential career opportunities.
- **Personalized Guidance:** Receive guidance based on your interests and strengths.

Optional follow-up questions are also supported.

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| Next.js 16.4.6 | React framework and application architecture |
| React 19.3 | Component-based UI |
| JavaScript (ES6+) | Application development |
| Tailwind CSS 4.3.3 | Styling and responsive UI |
| Lucide React | Icons |
| Motion | UI animations |
| Groq API | AI-powered responses |
| GPT-OSS 20B | Default AI model |
| Node.js | Runtime and backend logic |
| Axios | HTTP requests and data fetching |
| Cheerio | HTML parsing and web scraping |
| PDF.js | PDF text extraction |
| ExcelJS | Spreadsheet processing |
| ESLint 9 | Code quality and linting |
| Vercel | Deployment and hosting |
| Git & GitHub | Version control |

---

## 🧠 AI Integration

ClgWise uses the Groq API to power its AI-based guidance features.

**Default model:** `openai/gpt-oss-20b`

AI capabilities include:

- Admission-related question answering.
- Historical cutoff explanations.
- College comparison analysis.
- Engineering branch exploration.
- Career guidance.
- Personalized guidance based on student interests and strengths.

### Data-grounded AI

The Admission Assistant and College Comparison workflows use relevant information from the ClgWise dataset as context.

The AI is instructed not to fabricate official college names, institute codes, course records, cutoffs, or percentile values.

AI-generated guidance is informational and should not be treated as an official admission decision.

---

## 📚 Admission Data & Extraction

ClgWise uses structured Maharashtra engineering admission data extracted from official CET Cell resources.

### Current Dataset

| Dataset Metric | Records |
|---|---:|
| Institutes | 387 |
| Institutes with cutoff data | 372 |
| Courses | 2,031 |
| Historical cutoff records | 15,609 |
| Pages processed | 1,580 |
| PDF extraction failures | 0 |
| Parsing errors recorded | 204 |

**Academic Year:** 2026–27  
**Admission Round:** CAP Round I

### Official Data Sources

- [Maharashtra CET Cell — Institute-wise Allotment List](https://fe2026.mahacet.org/StaticPages/frmInstituteWiseAllotmentList)
- [Official Engineering CAP Round I Cutoff PDF](https://cappublicdocs2026.blob.core.windows.net/documents/2026ENGG_CAP1_MH_CutOff_V1.pdf)

### Dataset Location

`lib/data/admissions/2026-27/master-colleges.json`

The extracted records are stored in a structured JSON dataset and consumed by the application's backend.

**Data limitations:**
- The dataset represents historical 2026–27 CAP Round I information.
- 204 parsing errors were recorded during extraction.
- 15 institutes currently have no extracted cutoff data. This does not mean those institutes have no seats.
- Historical cutoff percentiles are not guarantees of future admission.
- The dataset should not be treated as live seat availability.

---

## 🏗️ Project Architecture

ClgWise follows the Next.js Pages Router architecture.

```text
ClgWise/
│
├── components/
│   ├── home/
│   │   ├── Hero.js
│   │   ├── FindColleges.js
│   │   ├── ExploreColleges.js
│   │   ├── CollegeComparison.js
│   │   ├── AdmissionAssistant.js
│   │   └── BranchCareerGuidance.js
│   │
│   ├── college/
│   │   └── CollegeDetails.js
│   │
│   └── layout/
│       └── Navbar.js
│
├── lib/
│   ├── ai/
│   │   ├── groqClient.js
│   │   ├── admissionAssistant.js
│   │   └── collegeComparison.js
│   │
│   └── data/
│       └── admissions/
│           ├── 2026-27/
│           │   └── master-colleges.json
│           └── getAdmissionStats.js
│
├── pages/
│   ├── api/
│   │   ├── ai/
│   │   │   ├── admission-assistant.js
│   │   │   ├── branch-career-guidance.js
│   │   │   ├── college-comparison.js
│   │   │   ├── personalized-suggestions.js
│   │   │   └── cap-choice-guidance.js
│   │   │
│   │   └── colleges/
│   │       ├── index.js
│   │       └── [instituteCode].js
│   │
│   ├── colleges/
│   │   └── [instituteCode].js
│   │
│   ├── _app.js
│   └── index.js
│
├── styles/
│   └── globals.css
│
├── .env.local
├── package.json
└── README.md
```

*This is a high-level overview of the main application structure, not an exhaustive list of every repository file.*

---

## 🔌 API Routes

### College APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/colleges` | Retrieve the college directory |
| GET | `/api/colleges/[instituteCode]` | Retrieve individual college details |

### AI APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/ai/admission-assistant` | AI admission chat |
| POST | `/api/ai/college-comparison` | Compare engineering colleges |
| POST | `/api/ai/branch-career-guidance` | Branch and career guidance |
| POST | `/api/ai/personalized-suggestions` | Personalized college suggestions |
| POST | `/api/ai/cap-choice-guidance` | CAP choice guidance |

---

## ⚙️ Getting Started

Follow these steps to run ClgWise locally.

### 1. Clone the repository

```bash
git clone https://github.com/Kartikp12/ClgWise.git
```

### 2. Navigate to the project

```bash
cd ClgWise
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env.local` file in the project root.

```env
GROQ_API_KEY=your_groq_api_key
GROQ_MODEL=openai/gpt-oss-20b
```

Get your API key from [Groq Console](https://console.groq.com/).

`GROQ_MODEL` is optional because the application uses `openai/gpt-oss-20b` as its default model.

**Important:** Never commit your `.env.local` file or expose your API key in frontend code.

### 5. Start the development server

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

### 6. Build for production

```bash
npm run build
```

### 7. Run lint checks

```bash
npm run lint
```

---

## 🚀 Deployment

ClgWise is deployed on Vercel.

**Live Application:**  
https://clg-wise.vercel.app/

To deploy your own instance:

1. Fork or import the GitHub repository.
2. Connect the repository to Vercel.
3. Configure `GROQ_API_KEY` in Vercel Environment Variables.
4. Add `GROQ_MODEL` if you want to override the default model.
5. Deploy the project.

---

## 🗺️ Roadmap

Planned improvements and future capabilities:

- [ ] Personalized Suggestions enhancements.
- [ ] Transparency section and improved footer.
- [ ] Responsive UI and accessibility improvements.
- [ ] Complete integration and production testing.
- [ ] AI Document Intelligence.
- [ ] Complete CAP Choice Guidance.
- [ ] AI Admission Insights.
- [ ] Improved admission data coverage and future academic-year updates.

---

## ⚠️ Disclaimer

ClgWise is an independent educational guidance project and is not affiliated with or endorsed by the Maharashtra State CET Cell.

Admission information is based on the available historical dataset, currently representing 2026–27 CAP Round I records.

Cutoff percentiles and historical admission records are provided for informational purposes only. They do not guarantee admission, eligibility, seat availability, or future cutoff outcomes.

Students should always verify important admission information through official CET Cell notifications and documents.

---

## 👨‍💻 Author

**Kartik Patil**

Frontend Developer | AI & Blockchain Enthusiast

- GitHub: [@Kartikp12](https://github.com/Kartikp12)
- Portfolio: [kartikpatil.vercel.app](https://kartikpatil.vercel.app/)
- Project: [ClgWise](https://clg-wise.vercel.app/)

---

<p align="center">
  <strong>Built with ❤️ to make engineering college discovery simpler and smarter.</strong>
</p>

<p align="center">
  ⭐ If you find ClgWise useful, consider giving the repository a star!
</p>
