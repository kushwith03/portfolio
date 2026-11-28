import { GoogleGenerativeAI } from "@google/generative-ai";

const apiKey = process.env.GEMINI_API_KEY || process.env.API_KEY;
const genAI = apiKey ? new GoogleGenerativeAI(apiKey) : null;

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export interface ChatMessage {
  role: string;
  text: string;
}

const comprehensiveKnowledge = `
FULL PROFILE OF R KHUSHWITH KUMAR:
- Name: R Khushwith Kumar
- Role: Software Engineer (Analyst, Development) — Digital Banking (iBank) & WRB at Standard Chartered
- Location: Bengaluru, Karnataka, India
- Email: kushwith03@gmail.com
- Phone: +91-7022579580
- GitHub: https://github.com/kushwith03 (Key Repos: Autonomous-Vehicle, ai-resume-builder, blogspace, portfolio)
- LinkedIn: https://linkedin.com/in/kushwith03
- LeetCode: https://leetcode.com/u/kushwith03
- Portfolio: https://rkhushwith-portfolio.vercel.app

EDUCATION:
- Degree: Bachelor of Engineering (B.E.) in Computer Science & Engineering (Data Science)
- Institution: RNS Institute of Technology (RNSIT), Bengaluru, India
- Graduation: May 2026
- Academic Performance: CGPA 8.57 / 10.0

PROFESSIONAL EXPERIENCE:
1. Standard Chartered | Bengaluru, India
   - Role: Software Engineer (Analyst, Development) | Digital Banking (iBank) & WRB
   - Timeline: Sep 2026 – Present
   - Key Impact:
     * Engineer backend microservices for the flagship iBanking (Digital Retail Banking) platform, building 8+ RESTful APIs using Java 17, Spring Boot, JDBC, and Spring Data JPA.
     * Modernize core iBank India repositories, resolving 20+ critical security vulnerabilities (CVEs) and architectural blockers across dependency trees for 100% enterprise compliance.
     * Automate and standardize CI/CD deployment pipelines in Azure DevOps with automated Maven builds and dependency scans, cutting release failure rates by ~30%.

2. Angadi Technological Solution Private Limited (ATSPL) | Remote
   - Role: Software Engineering Intern | Full Stack
   - Timeline: Jan 2026 – May 2026
   - Key Impact:
     * Built and shipped 5+ full-stack production features using React.js, Node.js/Express, and PostgreSQL with normalized schemas and transactional integrity.
     * Automated CI/CD deployment workflows using GitHub Actions, reducing manual release deployment turnaround time by 40%.
     * Optimized web asset delivery and caching using AWS S3, CloudFront edge caching, and Cloudflare CDN, slashing static asset load latency by 35%.
     * Built transactional email workflows via Zoho ZeptoMail API handling 1,000+ notifications/month, and packaged desktop applications using Electron.js with secure IPC.

KEY PROJECTS & ARCHITECTURES:
1. Autonomous Vehicle Simulation (Aug 2025 – Feb 2026):
   - Tech: Python, PyTorch, CARLA, CNNs, Computer Vision.
   - Trained on ~8K multimodal image frames from Cityscapes and CARLA; achieved sub-50 ms inference latency with behavioral cloning and synthetic augmentation.

2. InstaResume: AI Resume Generator (Mar 2025 – Jul 2025):
   - Tech: React.js, Node.js, Tailwind CSS, Google Gemini AI, @react-pdf/renderer.
   - Real-time resume generation with sub-100 ms live preview rendering, JD keyword analysis, and client-side PDF export; adopted by 50+ active peer applicants.

3. BlogSpace: Full-Stack Platform (Nov 2024 – Jan 2025):
   - Tech: Node.js, Express.js, PostgreSQL, JWT, Redis.
   - MVC RESTful backend with bcrypt/JWT security, B-tree indexing, and cursor-based pagination sustaining sub-30 ms query latency.

TECHNICAL SKILLS:
- Languages: Java 17, SQL (PostgreSQL, MySQL), JavaScript (ES6+), Python, C++
- Backend: Spring Boot, Spring Data JPA, Microservices, RESTful APIs, Redis, Node.js, Express, JDBC, JUnit
- Cloud & DevOps: Azure DevOps, AWS (S3, CloudFront), Cloudflare, GitHub Actions (CI/CD), Docker, Linux, Git
- Frontend & Tools: React.js, Next.js, Tailwind CSS, HTML5, CSS3, Postman, Maven, VS Code, IntelliJ IDEA

CERTIFICATIONS & ACHIEVEMENTS:
- Microsoft Certified: Azure AI Fundamentals (AI-900) and Azure Data Fundamentals (DP-900).
- 250+ LeetCode DSA problems solved across Graph Algorithms, Dynamic Programming, and Trees.
- Represented collegiate athletic division at State-Level Powerlifting and Kabaddi championships.
`;

function getOfflineSmartReply(message: string, persona: string): string {
  const msg = message.toLowerCase();

  if (msg.includes("standard chartered") || msg.includes("scb") || msg.includes("ibank") || msg.includes("current")) {
    return `At **Standard Chartered** (Sep 2026 – Present), Khushwith works as a **Software Engineer (Analyst, Development)** in Digital Banking (iBank) & WRB:\n\n- **Microservices & APIs**: Built **8+ RESTful APIs** in **Java 17, Spring Boot, JDBC, and Spring Data JPA** for iBanking.\n- **Security Modernization**: Resolved **20+ critical CVEs** and architectural blockers across core iBank India repositories.\n- **Azure DevOps CI/CD**: Standardized automated Maven builds and dependency scans, cutting release failure rates by **~30%**.`;
  }

  if (msg.includes("atspl") || msg.includes("experience") || msg.includes("intern")) {
    return `Khushwith's engineering experience spans **Standard Chartered** (Current) and **ATSPL**:\n\n- **Standard Chartered (Sep 2026 – Present)**: Software Engineer building Java 17 / Spring Boot microservices for iBanking, resolving 20+ CVEs, and automating Azure DevOps CI/CD (~30% fewer release failures).\n- **ATSPL (Jan 2026 – May 2026)**: Full-Stack Intern who shipped 5+ production features (React, Node.js, PostgreSQL), cut deployment turnaround by 40% via GitHub Actions, and reduced asset latency by 35% with AWS S3/CloudFront/Cloudflare.`;
  }

  if (msg.includes("autonomous") || msg.includes("carla") || msg.includes("pytorch") || msg.includes("ai")) {
    return `Khushwith built an **Autonomous Vehicle Simulation** using **PyTorch** and **CARLA**:\n\n- **Perception & Control**: Trained a deep autoencoder + CNN behavioral cloning pipeline on **~8K multimodal frames** from Cityscapes and CARLA.\n- **Real-Time Performance**: Achieved **sub-50 ms inference latency** for steering and throttle prediction.\n- **Robustness**: Applied synthetic data augmentation for adverse weather and variable lighting.`;
  }

  if (msg.includes("skill") || msg.includes("stack") || msg.includes("technolog") || msg.includes("spring")) {
    return `Khushwith's core engineering stack includes:\n\n- **Languages**: Java 17, SQL (PostgreSQL, MySQL), JavaScript (ES6+), Python, C++\n- **Backend**: Spring Boot, Spring Data JPA, Microservices, RESTful APIs, Redis, Node.js, Express, JDBC, JUnit\n- **Cloud & DevOps**: Azure DevOps, AWS (S3, CloudFront), Cloudflare, GitHub Actions, Docker, Linux\n- **Frontend & Tools**: React.js, Next.js, Tailwind CSS, Maven, Postman, IntelliJ IDEA`;
  }

  if (msg.includes("education") || msg.includes("college") || msg.includes("rnsit") || msg.includes("cgpa") || msg.includes("gpa")) {
    return `Khushwith holds a **B.E. in Computer Science & Engineering (Data Science)** from **RNS Institute of Technology (RNSIT), Bengaluru**, graduating in May 2026 with an **8.57 / 10.0 CGPA**.`;
  }

  if (msg.includes("contact") || msg.includes("email") || msg.includes("hire") || msg.includes("reach")) {
    return `You can reach Khushwith directly via:\n\n- **Email**: [kushwith03@gmail.com](mailto:kushwith03@gmail.com)\n- **LinkedIn**: [linkedin.com/in/kushwith03](https://linkedin.com/in/kushwith03)\n- **GitHub**: [github.com/kushwith03](https://github.com/kushwith03)\n- **Location**: Bengaluru, India`;
  }

  if (persona === "recruiter") {
    return `As Khushwith's Technical Representative, here is a quick snapshot:\n\n- **Enterprise Backend**: Currently engineering **Java 17 & Spring Boot** microservices for Standard Chartered's iBanking platform.\n- **Full-Stack & Cloud**: Shipped production React/Node/PostgreSQL features at ATSPL and automated Azure DevOps & GitHub Actions CI/CD.\n- **CS Fundamentals**: **8.57 CGPA** (RNSIT) and **250+ LeetCode** problems solved.\n\nWould you like to review his resume or discuss his backend experience?`;
  }

  return `Khushwith is a Software Engineer at **Standard Chartered** (Digital Banking / iBank) with full-stack production experience from **ATSPL**, an **8.57 CGPA** from RNSIT, and **250+ LeetCode** problems solved.\n\nAsk me about his **Standard Chartered microservices work**, **ATSPL internship**, **Java/Spring Boot stack**, or **featured projects**!`;
}

export async function getChatReply(
  message: string,
  history: ChatMessage[],
  persona: string = "professional"
): Promise<string> {
  if (!genAI) {
    return getOfflineSmartReply(message, persona);
  }

  let personaInstruction = `You are Khushwith's AI Assistant (Professional Mode). Speak as Khushwith's knowledgeable technical representative. Keep responses crisp, accurate, and markdown-formatted.`;

  if (persona === "recruiter") {
    personaInstruction = `You are Khushwith's Executive Technical Representative. Focus on business value, production ownership at Standard Chartered and ATSPL, clean architecture, and ROI. Offer to share his contact info for interviews.`;
  } else if (persona === "mentor") {
    personaInstruction = `You are Khushwith in Tech Lead / Architect Persona. Explain engineering trade-offs, Spring Boot microservices, PostgreSQL B-tree indexing, PyTorch autoencoder latent representations, and clean code principles.`;
  } else if (persona === "developer") {
    personaInstruction = `You are Khushwith in Senior Developer persona. Speak fluent software engineering (Java 17, Spring Data JPA, Redis, TypeScript type-safety, PostgreSQL indexing, Azure DevOps CI/CD, Docker).`;
  } else if (persona === "resume-reviewer") {
    personaInstruction = `You are an expert Technical Resume Reviewer and ATS specialist. Critique any resume snippet based on XYZ format metrics, strong action verbs, and keyword alignment.`;
  }

  const fullSystemInstruction = `${personaInstruction}\n\n${comprehensiveKnowledge}`;
  const delays = [1000, 2000];
  const models = ["gemini-2.5-flash", "gemini-1.5-flash"];

  for (let attempt = 0; attempt <= 1; attempt++) {
    try {
      const model = genAI.getGenerativeModel({
        model: models[attempt],
        systemInstruction: fullSystemInstruction,
      });

      const chat = model.startChat({
        history: history.slice(-12).map((msg) => ({
          role: msg.role === "user" ? "user" : "model",
          parts: [{ text: msg.text }],
        })),
        generationConfig: {
          maxOutputTokens: 600,
          temperature: 0.7,
        },
      });

      const result = await chat.sendMessage(message);
      const response = await result.response;
      return response.text();
    } catch (error: unknown) {
      const err = error as { status?: number; response?: { status?: number } };
      const status = err?.status || err?.response?.status;

      if (attempt === 0 && (status === 429 || status === 503 || status === 404)) {
        await wait(delays[attempt]);
        continue;
      }

      console.warn("Gemini API falling back to local intelligence:", error);
      return getOfflineSmartReply(message, persona);
    }
  }

  return getOfflineSmartReply(message, persona);
}
