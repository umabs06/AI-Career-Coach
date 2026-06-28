import { GoogleGenerativeAI } from "@google/generative-ai";

// Standard mock generator for a highly personalized experience when API key is not present/mock mode is active
export const generateMockReport = (profile) => {
  const { name, currentRole, skills, dreamCareer, experienceYears } = profile;
  
  return {
    profileAnalysis: {
      summary: `Hello ${name}! Transitioning from a ${currentRole || "current role"} to a ${dreamCareer} with ${experienceYears} years of experience is an exciting and highly achievable path. Your background provides a solid foundation, and by targeting specific skill gaps, we can accelerate your transition.`,
      strengths: [
        `Valuable domain knowledge from your experience as a ${currentRole || "current role"}.`,
        `Demonstrated capability in core skills: ${skills || "problem-solving"}.`,
        "Adaptable learning mindset and transferrable professional skills.",
        "Clear goal-oriented vision targeting a career as a " + dreamCareer + "."
      ],
      weaknesses: [
        `Direct project experience in the specific tech stack of a ${dreamCareer}.`,
        `Established professional network in the ${dreamCareer} industry.`,
        "Formal certifications validating advanced concepts in the target field."
      ]
    },
    skillGap: {
      analysis: `To successfully transition to a ${dreamCareer}, you need to bridge the gap between your current skills (${skills}) and the industry requirements. The recommended learning path focus is on hands-on practical skills and industry-standard tooling.`,
      skillsToLearn: [
        {
          name: "Advanced Industry Tooling & Frameworks",
          description: `Mastering tools specific to the ${dreamCareer} role (e.g., modern framework libraries, development platforms, or analytical tools).`,
          priority: "High"
        },
        {
          name: "System Design & Architecture",
          description: "Understanding how components scale, integrate, and deploy in professional production environments.",
          priority: "Medium"
        },
        {
          name: "Technical Portfolio Building",
          description: "Applying concepts to build and document end-to-end projects that showcase technical depth.",
          priority: "High"
        },
        {
          name: "Agile Methodologies & Collaboration",
          description: "Working with version control, continuous integration, and collaborating in team-based environments.",
          priority: "Low"
        }
      ]
    },
    learningRoadmap: [
      {
        phase: "Phase 1: Foundations & Core Concepts (Month 1)",
        focus: `Establish a strong understanding of fundamental concepts required for a ${dreamCareer}.`,
        topics: [
          "Complete intensive courses on core principles and theory.",
          "Set up standard local development/workspace environments.",
          "Build 3-5 minor exercises focusing on key logic and inputs.",
          "Read documentation on best practices and industry styles."
        ]
      },
      {
        phase: "Phase 2: Deep Dive & Tools (Month 2)",
        focus: "Master professional frameworks and toolsets.",
        topics: [
          "Integrate libraries and advanced modules into your work.",
          "Learn data management, system states, or processing flows.",
          "Initiate your first complex project combining multiple layers.",
          "Understand debugging, diagnostics, and testing patterns."
        ]
      },
      {
        phase: "Phase 3: Integration, Projects & Portfolio (Month 3)",
        focus: "Deploy real-world projects and optimize for searchability.",
        topics: [
          "Complete and publish a capstone project on GitHub/Portfolio.",
          "Optimize project speed, layout, and document implementation details.",
          "Obtain relevant entry certifications.",
          "Begin mock interview practice and prepare professional write-ups."
        ]
      }
    ],
    projects: [
      {
        title: `Professional ${dreamCareer} Showcase`,
        description: `A production-grade project demonstrating standard integrations, clean architecture, and responsive handling relevant to a ${dreamCareer}.`,
        techStack: ["React", "Tailwind CSS", "Local Storage", "API Integration"],
        difficulty: "Intermediate",
        impact: "Proves you can build, deploy, and style responsive systems that manage complex state and retrieve network data."
      },
      {
        title: "Enterprise Dashboard & Analytics",
        description: "An interactive workspace visualizing data flows, utilizing state management, and showing performance charts.",
        techStack: ["Node.js", "Express", "ChartJS/Recharts", "JSON DB"],
        difficulty: "Advanced",
        impact: "Highlights your capacity to handle asynchronous workflows, data rendering, and polished design systems."
      },
      {
        title: "Microservices/API Ecosystem",
        description: "A secure backend API handling user authentication, rate limiting, and CRUD operations for resources.",
        techStack: ["JWT", "REST API", "Docker", "Jest"],
        difficulty: "Intermediate",
        impact: "Demonstrates your knowledge of security guidelines, server setup, database structure, and automated unit testing."
      }
    ],
    certifications: [
      {
        name: `Professional ${dreamCareer} certification`,
        provider: "Google / Coursera / Udacity",
        cost: "Paid (Financial aid available)",
        description: "A comprehensive pathway covering foundational concepts, real-world case studies, and practical projects."
      },
      {
        name: "AWS Certified Cloud Practitioner",
        provider: "Amazon Web Services",
        cost: "Paid ($100 USD)",
        description: "Provides a strong foundation in cloud deployment, serverless hosting, and scalable infrastructure, highly valued for " + dreamCareer + " roles."
      },
      {
        name: "FreeCodeCamp Technical Certifications",
        provider: "FreeCodeCamp",
        cost: "Free",
        description: "Offers verified certifications in responsive design, algorithms, and libraries through practical exercises."
      }
    ],
    interviewPrep: [
      {
        question: `Why are you looking to transition into a ${dreamCareer} role?`,
        category: "Behavioral",
        tips: "Highlight transferable skills. Frame your past experience as a strength rather than a detour, focusing on your passion and drive to learn.",
        sampleResponse: `Throughout my ${experienceYears} years as a ${currentRole || "professional"}, I have developed strong skills in solving problems and managing deliverables. I realized my true interest lies in the responsibilities of a ${dreamCareer}, where I can leverage my background to build efficient solutions. I have dedicated significant personal hours to training, certifications, and project builds, and I am excited to apply these skills professionally.`
      },
      {
        question: `How would you explain the core concepts of your primary skills (${skills}) to a non-technical stakeholder?`,
        category: "Technical / Communication",
        tips: "Use a simple analogy, avoid industry-specific jargon, and tie it back to business value (saving time, reducing errors, or boosting revenue).",
        sampleResponse: "I explain technical complexity by comparing it to standard systems. For example, if I'm explaining databases, I compare them to a library filing system: a database index is like a catalog index, helping us find files instantly rather than reading every book in the library."
      },
      {
        question: "Describe a challenging problem you faced in your recent projects and how you resolved it.",
        category: "Technical / Problem Solving",
        tips: "Use the STAR method (Situation, Task, Action, Result). Focus on your analytical steps and what you learned.",
        sampleResponse: "In a recent project, we faced a major bottleneck where data loads were taking upwards of 8 seconds. I analyzed the network calls and discovered duplicate queries. I implemented client-side state caching and pagination, which reduced load times to under 1.2 seconds, dramatically improving the user experience."
      }
    ],
    resumeTips: {
      originalSummarySuggestionPlaceholder: `Currently, your resume summary might look like: "Experienced professional with skills in ${skills} looking to become a ${dreamCareer}." Let's write a version that highlights high business value and matches ATS algorithms.`,
      improvedSummary: `Dynamic and results-driven professional with ${experienceYears} years of experience in system efficiency and delivery. Transitioning into a ${dreamCareer} role, combining a strong foundation in ${skills} with hands-on experience building modern scalable applications. Proven track record of analytical problem-solving and rapid technology adoption, ready to deliver immediate value in a fast-paced environment.`,
      bulletPoints: [
        `Reframe your ${currentRole} experience to emphasize transferable analytical skills and accomplishments rather than daily tasks.`,
        `Include a dedicated "Projects" section highlighting your ${dreamCareer} portfolio with clickable links.`,
        "Utilize key action verbs (e.g., engineered, optimized, spearheaded) to start each bullet point."
      ]
    },
    actionPlan: {
      intro: "This 30-day action plan is designed to build momentum and establish high-intensity habits. Focus on daily consistency.",
      weeks: [
        {
          week: "Week 1: Foundation & Roadmap Setup",
          tasks: [
            "Complete setting up your development workspace and GitHub portfolio page.",
            `Commit to 1 hour of learning daily on core concepts for ${dreamCareer}.`,
            "Join at least two online developer communities or local meetups for networking."
          ]
        },
        {
          week: "Week 2: Initial Projects & Skill Building",
          tasks: [
            "Build and commit your first simple project to GitHub.",
            "Study Advanced Industry Tooling and write a brief technical blog post or note on your learnings.",
            "Connect with three people currently working as a " + dreamCareer + " on LinkedIn."
          ]
        },
        {
          week: "Week 3: Advanced Integrations & Resume Rewrite",
          tasks: [
            `Incorporate database features or external APIs into your projects.`,
            `Update your resume summary with our recommended draft and post it for feedback.`,
            "Conduct your first mock interview session (recording yourself to review)."
          ]
        },
        {
          week: "Week 4: Capstone Project & Job Applications",
          tasks: [
            "Deploy your portfolio website showing all projects built during the month.",
            "Write a detailed README for your capstone project with setup instructions and architecture charts.",
            "Apply to your first three junior/transitional positions in the target field."
          ]
        }
      ],
      motivation: "Success is the sum of small efforts, repeated day in and day out. Stay focused on your goals, track your progress daily, and celebrate small wins. You've got this!"
    }
  };
};

export const generateCareerReport = async (profile, apiKey) => {
  if (!apiKey) {
    console.log("No API key provided, generating mock report.");
    return generateMockReport(profile);
  }

  try {
    const ai = new GoogleGenerativeAI(apiKey);
    // Using gemini-2.5-flash which is the standard, fast, and cost-effective model supporting JSON output
    const model = ai.getGenerativeModel({
      model: "gemini-2.5-flash",
      generationConfig: {
        responseMimeType: "application/json",
      },
    });

    const prompt = `
You are an expert AI Career Coach. Your goal is to analyze the user's profile and generate a comprehensive, highly actionable, and motivating career coaching report.

User Profile:
- Name: ${profile.name}
- Current Education or Job: ${profile.currentRole}
- Skills: ${profile.skills}
- Dream Career: ${profile.dreamCareer}
- Years of Experience: ${profile.experienceYears}

Please analyze this profile and return a JSON object that strictly adheres to the following structure:
{
  "profileAnalysis": {
    "summary": "String. Detailed overview of their career transition path, acknowledging their specific background, and offering coaching insights.",
    "strengths": ["Array of Strings. 3-4 key strengths based on their current experience and skills."],
    "weaknesses": ["Array of Strings. 2-3 weaknesses or challenges they must overcome for this transition."]
  },
  "skillGap": {
    "analysis": "String. Deep dive analysis into the skills they currently have versus what they need for the dream career.",
    "skillsToLearn": [
      {
        "name": "String. Name of the skill.",
        "description": "String. Detailed description of why they need to learn it and what it entails.",
        "priority": "String. High, Medium, or Low."
      }
    ]
  },
  "learningRoadmap": [
    {
      "phase": "String. E.g. 'Phase 1: Foundations (Month 1)'",
      "focus": "String. Clear focus of this phase.",
      "topics": ["Array of Strings. 3-4 specific topics, courses, or actionable learning milestones."]
    }
  ],
  "projects": [
    {
      "title": "String. Project Title.",
      "description": "String. Detailed description of what the project does.",
      "techStack": ["Array of Strings. Technologies they should use."],
      "difficulty": "String. Beginner, Intermediate, or Advanced.",
      "impact": "String. Explanation of how this project stands out on a resume."
    }
  ],
  "certifications": [
    {
      "name": "String. Name of the certification.",
      "provider": "String. Coursera, AWS, Google, Microsoft, etc.",
      "cost": "String. E.g., Free, Paid ($150), etc.",
      "description": "String. Why this specific certification will validate their skills to recruiters."
    }
  ],
  "interviewPrep": [
    {
      "question": "String. Common interview question tailored to their dream career and transition.",
      "category": "String. Behavioral, Technical, etc.",
      "tips": "String. Explanation of what the interviewer is looking for.",
      "sampleResponse": "String. A high-quality sample response utilizing their background and skills."
    }
  ],
  "resumeTips": {
    "originalSummarySuggestionPlaceholder": "String. Critical feedback on common mistakes in their current profile summary.",
    "improvedSummary": "String. A rewritten, ATS-optimized, high-impact professional summary they can copy-paste onto their resume.",
    "bulletPoints": ["Array of Strings. 2-3 specific resume writing tips matching this transition."]
  },
  "actionPlan": {
    "intro": "String. High-energy motivational intro.",
    "weeks": [
      {
        "week": "String. E.g., Week 1: Getting Started",
        "tasks": ["Array of Strings. 3-4 highly actionable daily/weekly goals."]
      }
    ],
    "motivation": "String. A powerful, inspiring closing statement to encourage action."
  }
}

Ensure that your response is valid JSON. Tailor your coaching to their specific years of experience (${profile.experienceYears}) and current role (${profile.currentRole}) so that the suggestions are realistic and highly personalized.
`;

    const result = await model.generateContent(prompt);
    const responseText = result.response.text();
    return JSON.parse(responseText);
  } catch (error) {
    console.error("Error generating report with Gemini API:", error);
    throw error;
  }
};
