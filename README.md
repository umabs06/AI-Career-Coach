# 🚀 AI Career Coach & Blueprint Builder

AI Career Coach is a premium, production-ready career transition assistant powered by **Google Gemini API** (`gemini-2.5-flash`). It is designed to analyze an individual's current skills and target role, evaluate skill gaps, and instantly compile a highly structured, 90-day learning roadmap along with hands-on projects, certification paths, personalized interview prep, and ATS-optimized resume enhancements.

---

## 📸 Interface Screenshots

Here is a preview of the premium, dark-mode user interface designed with Tailwind CSS, Lucide icons, and modern glassmorphic aesthetics:

### 1. Welcome & Career Analysis Form
The entry dashboard where users input their professional profile, set their target role, and configure the Gemini API connectivity (includes a seamless **Mock Mode** for demonstration).
![Career Analysis Form](images/landing_page.png)

### 2. Tailored Analysis Dashboard
Once processed, a dashboard provides detailed feedback on candidate strengths, weaknesses, and prioritized skills required for the target career.
![Tailored Analysis Dashboard](images/dashboard_top.png)

### 3. Month-by-Month Structured Roadmap
An interactive, step-by-step roadmap outlining foundation building, practical framework deep dives, and final portfolio integrations.
![Month-by-Month Structured Roadmap](images/dashboard_roadmap.png)

---

## 🔄 Application Workflow

The diagram below details the end-to-end data flow, illustrating how a user's career transition profile is processed and visualised:

```mermaid
graph TD
    A[User Profile Input] -->|1. Name, Current Role, Skills, Dream Career, Experience| B(Vite + React Frontend)
    B -->|2. Local Storage Cache Check| C{Has Cached Report?}
    C -->|Yes| D[Load from History Sidebar]
    C -->|No| E{API Key Set / Mock Mode?}
    E -->|Mock Mode Enabled| F[Generate Mock Blueprint locally]
    E -->|Gemini API Key Set| G[Assemble Prompt & call Google Gemini API]
    G -->|Structured System Instructions| H[Gemini Model Processing]
    H -->|Validated JSON Output| I[React JSON Parser]
    F -->|Mock JSON Output| I
    I -->|3. Save to Local Storage History| J[Update History State]
    I -->|4. Update UI Dashboard| K[Interactive Report Dashboard]
    
    K -->|Tab 1| K1[Strengths & Weaknesses]
    K -->|Tab 2| K2[Skill Gap Priority Analysis]
    K -->|Tab 3| K3[3-Month Phase Roadmap]
    K -->|Tab 4| K4[Real-World Project Recommendations]
    K -->|Tab 5| K5[Certification Guidelines]
    K -->|Tab 6| K6[Behavioral & Technical Q&A]
    K -->|Tab 7| K7[ATS Resume Summary Optimizer]
    
    K -->|Export Trigger| L[html2canvas + jsPDF Rendering]
    L -->|Download| M[Structured PDF Document]
```

---

## 🌟 Core Features

1. **AI-Driven Profile Assessment**
   Evaluates user background details to outline major transferrable strengths and critical vulnerabilities related to their goal.
2. **Prioritized Skill Gap Mapping**
   Breaks down specific tools, principles, and methodologies required for the target transition, sorted by impact priority (High, Medium, Low).
3. **90-Day Learning Roadmap**
   Lays out structured, month-by-month phases detailing foundations, frameworks, Capstone implementations, and mock interviews.
4. **Real-World Project Recommendations**
   Generates 3 customized project scenarios specifying tech stacks, difficulty levels, and the professional impact to showcase on Git/Portfolio.
5. **Certification Advisory**
   Provides curated guidelines on industry certificates (e.g. AWS, Coursera, FreeCodeCamp) including cost estimations and provider value.
6. **AI Interview Prep & Mock Responses**
   Suggests role-specific behavioral and technical questions, custom responses based on the candidate's actual experience, and interviewer tips.
7. **ATS-Ready Resume Profile Builder**
   Instantly rewrites the candidate's summary using industry action verbs and constructs customized bullet points designed to bypass ATS screening.
8. **Export & Offline Integration**
   - **PDF Generation**: Generates clean, download-ready multi-page report PDF files.
   - **Local Cache & History**: Persists all successful runs in standard web `localStorage` with full sidebar navigation.

---

## 🛠️ Tech Stack & Architecture

- **Client Logic:** React (v19) + Vite (v8)
- **Styling System:** Vanilla CSS + Tailwind CSS (v4)
- **AI Core:** `@google/generative-ai` (Gemini API Integration)
- **Graphics & Icons:** `lucide-react`
- **Transitions:** `framer-motion`
- **Document Export:** `html2canvas` & `jspdf`

---

## ⚙️ Local Development Setup

To run this application locally, ensure you have [Node.js](https://nodejs.org/) installed:

### 1. Clone the repository
```bash
git clone https://github.com/umabs06/AI-Career-Coach.git
cd AI-Career-Coach
```

### 2. Install dependencies
```bash
npm install
```

### 3. Configure Google Gemini API Key
- Launch the application (see next step).
- Click the **API Key** button in the top navigation panel.
- Paste your Google Gemini API Key.
- *Alternatively, toggle **Mock Mode** in the popup to browse all features immediately with highly detailed sample templates without using API units.*

### 5. Run the Dev Server
```bash
npm run dev
```
Open [http://localhost:5173/](http://localhost:5173/) or [http://localhost:5174/](http://localhost:5174/) in your browser.

### 6. Build for Production
```bash
npm run build
```
This outputs production-optimized assets into the `dist/` directory.

---

## 🛡️ License

This project is open-source and available under the [MIT License](LICENSE).
