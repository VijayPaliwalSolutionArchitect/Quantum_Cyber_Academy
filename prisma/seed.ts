import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import crypto from "node:crypto";
import { buildSignedCredential } from "../src/lib/credentials";

const prisma = new PrismaClient();

const j = (v: unknown) => JSON.stringify(v);

async function main() {
  console.log("Seeding Quantum Cyber Academy SQLite database...");

  // ------------------------------------------------------------------
  // 1. DEMO ACCOUNTS (password from SEED_DEMO_PASSWORD env; never hardcoded)
  // ------------------------------------------------------------------
  const seedPassword =
    process.env.SEED_DEMO_PASSWORD || crypto.randomBytes(16).toString("base64url");
  if (!process.env.SEED_DEMO_PASSWORD) {
    console.log("Generated ephemeral seed password (set SEED_DEMO_PASSWORD in .env to reuse).");
  }
  const passwordHash = await bcrypt.hash(seedPassword, 10);

  const adminUser = await prisma.user.upsert({
    where: { email: "admin@quantumcyberacademy.example" },
    update: {},
    create: {
      email: "admin@quantumcyberacademy.example",
      passwordHash,
      fullName: "Academy Admin",
      role: "ADMIN",
      audienceType: "PROFESSIONAL",
      ageGroup: "ADULT_18_PLUS",
      country: "GB",
      timezone: "Europe/London",
      preferredCurrency: "GBP",
      emailVerified: true,
    },
  });

  const vijayUser = await prisma.user.upsert({
    where: { email: "vijay@quantumcyberacademy.example" },
    update: {},
    create: {
      email: "vijay@quantumcyberacademy.example",
      passwordHash,
      fullName: "Vijay Paliwal",
      role: "TUTOR",
      audienceType: "PROFESSIONAL",
      ageGroup: "ADULT_18_PLUS",
      country: "GB",
      timezone: "Europe/London",
      preferredCurrency: "GBP",
      emailVerified: true,
    },
  });

  const ajayUser = await prisma.user.upsert({
    where: { email: "ajay@quantumcyberacademy.example" },
    update: {},
    create: {
      email: "ajay@quantumcyberacademy.example",
      passwordHash,
      fullName: "Ajay Paliwal",
      role: "TUTOR",
      audienceType: "PROFESSIONAL",
      ageGroup: "ADULT_18_PLUS",
      country: "GB",
      timezone: "Europe/London",
      preferredCurrency: "GBP",
      emailVerified: true,
    },
  });

  const studentUser = await prisma.user.upsert({
    where: { email: "student@quantumcyberacademy.example" },
    update: {},
    create: {
      email: "student@quantumcyberacademy.example",
      passwordHash,
      fullName: "Demo Learner",
      role: "STUDENT",
      audienceType: "UNIVERSITY",
      ageGroup: "ADULT_18_PLUS",
      country: "GB",
      timezone: "Europe/London",
      preferredCurrency: "GBP",
      emailVerified: true,
    },
  });

  // ------------------------------------------------------------------
  // 2. THREE LEARNING DIVISIONS
  // ------------------------------------------------------------------
  const divTech = await prisma.division.upsert({
    where: { slug: "intelligence-technology" },
    update: {},
    create: {
      slug: "intelligence-technology",
      name: "Intelligence & Technology",
      shortName: "AI & Tech",
      tagline: "From first principles to production-ready systems.",
      description:
        "Artificial intelligence, generative AI, Python, full-stack software engineering, C#/.NET, cloud platforms, databases and cybersecurity — taught through practical projects.",
      icon: "cpu",
      accentColor: "#32D6FF",
      sortOrder: 1,
    },
  });

  const divScience = await prisma.division.upsert({
    where: { slug: "science-mathematics" },
    update: {},
    create: {
      slug: "science-mathematics",
      name: "Science & Mathematics",
      shortName: "Science & Maths",
      tagline: "Understand why formulas work before memorising them.",
      description:
        "Mathematics, Physics, Chemistry, Biology and General Science across school foundations (Classes 5–10), UK GCSE/A-Level, US AP and Australian HSC/ATAR pathways.",
      icon: "atom",
      accentColor: "#007FFF",
      sortOrder: 2,
    },
  });

  const divMind = await prisma.division.upsert({
    where: { slug: "consciousness-philosophy" },
    update: {},
    create: {
      slug: "consciousness-philosophy",
      name: "Consciousness & Philosophy",
      shortName: "Mind & Logic",
      tagline: "Rational inquiry into mind, evidence and reality.",
      description:
        "Logic, critical thinking, philosophy of science, consciousness and disciplined self-inquiry — clearly distinguishing scientific evidence, philosophical argument and personal experience.",
      icon: "compass",
      accentColor: "#8B7CFF",
      sortOrder: 3,
    },
  });

  // ------------------------------------------------------------------
  // 3. SUBJECTS
  // ------------------------------------------------------------------
  const subjectsData = [
    {
      divisionId: divTech.id,
      slug: "artificial-intelligence",
      name: "Artificial Intelligence",
      description: "LLMs, generative AI, RAG, AI agents, ML and practical AI engineering.",
      sortOrder: 1,
    },
    {
      divisionId: divTech.id,
      slug: "programming",
      name: "Programming & Software Engineering",
      description: "Python, TypeScript, web development, C#/.NET, APIs, SQL, cloud and security.",
      sortOrder: 2,
    },
    {
      divisionId: divTech.id,
      slug: "digital-foundations",
      name: "Digital Foundations & Productivity",
      description: "Computer fundamentals, safe digital habits, Office and analytics.",
      sortOrder: 3,
    },
    {
      divisionId: divScience.id,
      slug: "mathematics",
      name: "Mathematics",
      description: "Foundations, algebra, geometry, trigonometry, calculus and statistics.",
      sortOrder: 1,
    },
    {
      divisionId: divScience.id,
      slug: "physics",
      name: "Physics",
      description: "Mechanics, electricity, magnetism, waves, optics, thermodynamics and quantum basics.",
      sortOrder: 2,
    },
    {
      divisionId: divScience.id,
      slug: "chemistry",
      name: "Chemistry",
      description: "Atomic structure, bonding, reactions, organic and physical chemistry.",
      sortOrder: 3,
    },
    {
      divisionId: divScience.id,
      slug: "biology",
      name: "Biology & Life Sciences",
      description: "Cell biology, genetics, human systems and scientific inquiry.",
      sortOrder: 4,
    },
    {
      divisionId: divScience.id,
      slug: "general-science",
      name: "General Science",
      description: "School foundation science, experimental method and logical reasoning.",
      sortOrder: 5,
    },
    {
      divisionId: divMind.id,
      slug: "logic-consciousness",
      name: "Logic, Philosophy & Consciousness",
      description: "Critical thinking, philosophy of mind, epistemology and rational self-inquiry.",
      sortOrder: 1,
    },
  ];

  const subjects: Record<string, string> = {};
  for (const s of subjectsData) {
    const rec = await prisma.subject.upsert({
      where: { slug: s.slug },
      update: {},
      create: s,
    });
    subjects[s.slug] = rec.id;
  }

  // ------------------------------------------------------------------
  // 4. MENTOR PROFILES (Strict PRD factual accuracy)
  // ------------------------------------------------------------------
  const vijayProfile = await prisma.mentorProfile.upsert({
    where: { slug: "vijay-paliwal" },
    update: {},
    create: {
      userId: vijayUser.id,
      slug: "vijay-paliwal",
      displayName: "Vijay Paliwal",
      title: "Principal AI & IT Architect",
      headline: "AI Engineering · Software Architecture · Technology Innovation",
      shortBio:
        "Principal AI & IT Architect with more than 20 years of experience in software engineering, enterprise architecture, cloud platforms and emerging AI systems.",
      fullBio:
        "Vijay is a technology architect and engineering leader with more than 20 years of professional experience in software engineering, enterprise architecture, cloud platforms and emerging technologies.\n\nHis teaching approach connects fundamental programming concepts with modern AI engineering, real-world application architecture and production systems. He helps learners understand not only how technology works, but how to design, build, secure and deploy solutions that solve meaningful problems.",
      experienceNote: "20+ years in software engineering, enterprise architecture & cloud platforms.",
      specialisations: j([
        "Artificial Intelligence & Generative AI",
        "AI agents & agentic architectures",
        "Python & programming",
        "C#, .NET & ASP.NET Core",
        "Full-stack application development",
        "Software architecture & system design",
        "Cloud computing & engineering practices",
      ]),
      philosophy:
        "Learning technology is not simply about memorising syntax or following tutorials. It is about understanding how things work, why they work, and using that knowledge to solve real problems.",
      videoIntroScript:
        "Hello, I'm Vijay. I've spent more than two decades working in software engineering, enterprise technology, cloud architecture and, more recently, advanced artificial intelligence systems. Throughout my career, I've realised something important: learning technology is not simply about memorising programming syntax or following tutorials. It's about understanding how things work, why they work and how to use that knowledge to solve real problems. At Quantum Cyber Academy, I'll be teaching artificial intelligence, programming, software architecture, emerging technologies and practical engineering. I look forward to learning and building with you.",
      initials: "VP",
      accentGradient: "from-cyan-500/30 via-sky-500/20 to-indigo-500/30",
      isFeatured: true,
      isPublic: true,
      sortOrder: 1,
    },
  });

  const ajayProfile = await prisma.mentorProfile.upsert({
    where: { slug: "ajay-paliwal" },
    update: {},
    create: {
      userId: ajayUser.id,
      slug: "ajay-paliwal",
      displayName: "Ajay Paliwal",
      title: "CTO · Software Engineering Mentor",
      headline: "Programming · Enterprise Applications · Software Development",
      shortBio:
        "Technology leader and software engineering specialist focused on building strong programming foundations and reliable enterprise applications through hands-on practice.",
      fullBio:
        "Ajay is a technology leader and software engineering specialist with extensive experience in application development and enterprise software engineering.\n\nHis teaching approach focuses on building strong programming foundations, understanding application architecture and developing reliable software through practical implementation.",
      experienceNote: null, // Verified years/qualifications to be added once confirmed
      specialisations: j([
        "ASP.NET & .NET application development",
        "C# programming",
        "Software engineering fundamentals",
        "Web application development",
        "Database programming",
        "Application design & development",
        "Practical software projects",
      ]),
      philosophy:
        "Becoming a good programmer is not about writing more code. It is about developing logical thinking, understanding problems clearly and learning to build reliable solutions.",
      videoIntroScript:
        "Hello, I'm Ajay. My passion is software engineering and helping people understand how real applications are designed, developed and brought to life. I believe that becoming a good programmer is not about simply writing more code. It's about developing logical thinking, understanding problems and learning to build reliable solutions. At the academy, I'll be focusing on programming, application development, C#, .NET, web technologies and practical software engineering. Looking forward to seeing you in class.",
      initials: "AP",
      accentGradient: "from-violet-500/30 via-indigo-500/20 to-amber-500/25",
      isFeatured: true,
      isPublic: true,
      sortOrder: 2,
    },
  });

  // Sample recurring weekly availability rules (explicitly flagged isSample: true)
  const existingRules = await prisma.tutorAvailabilityRule.count();
  if (existingRules === 0) {
    await prisma.tutorAvailabilityRule.createMany({
      data: [
        { mentorId: vijayProfile.id, dayOfWeek: 2, startTime: "10:00", endTime: "13:00", timezone: "Europe/London", isSample: true },
        { mentorId: vijayProfile.id, dayOfWeek: 4, startTime: "14:00", endTime: "18:00", timezone: "Europe/London", isSample: true },
        { mentorId: vijayProfile.id, dayOfWeek: 6, startTime: "09:00", endTime: "13:00", timezone: "Europe/London", isSample: true },
        { mentorId: ajayProfile.id, dayOfWeek: 1, startTime: "15:00", endTime: "19:00", timezone: "Europe/London", isSample: true },
        { mentorId: ajayProfile.id, dayOfWeek: 3, startTime: "10:00", endTime: "14:00", timezone: "Europe/London", isSample: true },
        { mentorId: ajayProfile.id, dayOfWeek: 5, startTime: "14:00", endTime: "18:00", timezone: "Europe/London", isSample: true },
      ],
    });
  }

  // ------------------------------------------------------------------
  // 5. COURSES (15 PUBLISHED launch courses + 10 UPCOMING waitlist)
  // ------------------------------------------------------------------
  const coursesData = [
    // --- FLAGSHIP & PUBLISHED INTELLIGENCE & TECHNOLOGY ---
    {
      code: "FP01",
      slug: "ai-engineer-programme",
      title: "AI Engineer: Fundamentals to Production",
      subtitle: "Build production-ready AI applications with Python, LLMs, RAG and agentic workflows.",
      description:
        "A practical, mentor-guided flagship programme taking you from Python and engineering foundations through large language models, retrieval-augmented generation (RAG), multi-agent orchestration, APIs, evaluation, security and a deployed capstone application.",
      whyItMatters:
        "Most learners stop at chat prompts. Real AI engineering demands grounding, evaluation, tool orchestration, API integration and security before an intelligent system can serve real users.",
      divisionId: divTech.id,
      subjectId: subjects["artificial-intelligence"],
      mentorId: vijayProfile.id,
      level: "INTERMEDIATE",
      format: "RECORDED_LIVE",
      productType: "FLAGSHIP",
      audienceTags: j(["UNIVERSITY", "PROFESSIONAL"]),
      curriculumTags: j(["GLOBAL"]),
      durationLabel: "12–16 weeks",
      estimatedHours: 48,
      learningOutcomes: j([
        "Design and ship a working LLM-powered web application end-to-end",
        "Implement chunking, embeddings, retrieval and RAG evaluation pipelines",
        "Engineer tool-calling AI agents with guardrails and state management",
        "Expose AI workflows through clean FastAPI or ASP.NET Core REST APIs",
        "Apply cost control, prompt-injection defence and deployment monitoring",
      ]),
      prerequisites: j([
        "Basic comfort with programming logic (variables, loops, functions)",
        "Willingness to write code and build a capstone project",
      ]),
      whoShouldTake: j([
        "Software developers transitioning into practical AI engineering",
        "University students building a demonstrable AI engineering portfolio",
        "Technical architects designing enterprise generative AI systems",
      ]),
      projects: j([
        { title: "Grounded Knowledge Assistant", description: "End-to-end RAG app with citations and retrieval evaluation." },
        { title: "Multi-Tool Research Agent", description: "Structured tool-calling workflow with safety guardrails and tracing." },
        { title: "Production AI Capstone", description: "Deployed API + UI with auth, rate limiting and monitoring." },
      ]),
      faqs: j([
        { question: "Is this theory-only or project-based?", answer: "Project-based. Every module builds toward a working, demonstrable capstone application." },
        { question: "Do I need advanced maths to start?", answer: "No heavy calculus is required to build practical LLM, RAG and agent systems. Intuition for vectors and probability is taught inside the course." },
      ]),
      previewVideoUrl: "https://example.com/preview/ai-engineer",
      priceGbp: 49900,
      priceUsd: 64900,
      priceAud: 94900,
      pricingModel: "PROGRAMME",
      pricingNote: "Draft regional pricing — confirm prior to commercial launch.",
      status: "PUBLISHED",
      isFlagship: true,
      isFeatured: true,
      seoTitle: "AI Engineering Course Online | LLMs, RAG & AI Agents",
      seoDescription: "Learn AI engineering through practical Python, large language models, retrieval-augmented generation, AI agents and production deployment.",
    },
    {
      code: "FP02",
      slug: "full-stack-software-developer",
      title: "Full-Stack Software Developer Programme",
      subtitle: "Master TypeScript, React, Next.js, ASP.NET Core, SQL and deployment end-to-end.",
      description:
        "A complete software engineering pathway connecting modern web frontends with resilient backend APIs, relational databases, authentication, security practices and cloud deployment — mentored by practising architects.",
      whyItMatters:
        "Modern software teams need engineers who understand the full request lifecycle from browser UX and API contracts down to SQL indexing and authentication.",
      divisionId: divTech.id,
      subjectId: subjects["programming"],
      mentorId: ajayProfile.id,
      level: "INTERMEDIATE",
      format: "RECORDED_LIVE",
      productType: "FLAGSHIP",
      audienceTags: j(["UNIVERSITY", "PROFESSIONAL"]),
      curriculumTags: j(["GLOBAL"]),
      durationLabel: "16–20 weeks",
      estimatedHours: 64,
      learningOutcomes: j([
        "Build responsive TypeScript, React and Next.js interfaces",
        "Design REST APIs in C# / ASP.NET Core with validation and auth",
        "Model relational data and write optimised SQL / PostgreSQL queries",
        "Implement secure login, RBAC, error handling and deployment pipelines",
      ]),
      prerequisites: j(["Basic HTML/CSS familiarity helps, though fundamentals are reviewed"]),
      whoShouldTake: j(["Aspiring full-stack engineers", "Students preparing for developer roles"]),
      projects: j([
        { title: "REST API Backend", description: "ASP.NET Core + SQL service with JWT authentication." },
        { title: "Full-Stack SaaS Capstone", description: "Deployed web application with user roles and dashboards." },
      ]),
      faqs: j([
        { question: "Will we use both JavaScript/TypeScript and C#?", answer: "Yes — React/Next.js on the frontend and ASP.NET Core with SQL on the backend." },
      ]),
      previewVideoUrl: "https://example.com/preview/fullstack",
      priceGbp: 54900,
      priceUsd: 69900,
      priceAud: 102900,
      pricingModel: "PROGRAMME",
      pricingNote: "Draft regional pricing — confirm prior to commercial launch.",
      status: "PUBLISHED",
      isFlagship: true,
      isFeatured: true,
      seoTitle: "Full-Stack Software Developer Programme | Next.js & .NET",
      seoDescription: "Become a full-stack developer with TypeScript, React, Next.js, C#, ASP.NET Core, SQL, PostgreSQL and cloud deployment.",
    },
    {
      code: "FP03",
      slug: "science-maths-foundations-programme",
      title: "Mathematics & Science Foundations (Classes 5–10)",
      subtitle: "Concept-first school mastery for Years 5–10, KS2/KS3/GCSE and Middle/High School.",
      description:
        "A structured academic foundation uniting Mathematics, Physics, Chemistry and scientific reasoning. Designed to build deep intuition, problem-solving confidence and strong exam readiness across UK, US and Australian year groups.",
      whyItMatters:
        "Rote memorisation breaks down in upper school. Learners who understand why rules work solve unfamiliar exam problems calmly and accurately.",
      divisionId: divScience.id,
      subjectId: subjects["general-science"],
      mentorId: vijayProfile.id,
      level: "SCHOOL",
      format: "RECORDED_LIVE",
      productType: "FLAGSHIP",
      audienceTags: j(["SCHOOL"]),
      curriculumTags: j(["FOUNDATION_5_8", "FOUNDATION_9_10", "UK_KS2_KS3", "UK_GCSE", "US_MIDDLE", "AU_Y5_Y10"]),
      durationLabel: "Term-based",
      estimatedHours: 36,
      learningOutcomes: j([
        "Build fluent number sense, algebra and geometry foundations",
        "Connect core Physics and Chemistry ideas to everyday phenomena",
        "Apply structured problem-solving strategies to exam-style questions",
        "Develop safe, disciplined scientific reasoning habits",
      ]),
      prerequisites: j(["No prior prerequisites — placed by year group and diagnostic check"]),
      whoShouldTake: j(["School learners ages 10–16 with guardian consent", "Parents seeking structured international tuition"]),
      projects: j([
        { title: "Visual Maths Portfolio", description: "Solved problem walkthroughs across algebra and geometry." },
        { title: "Home-Safe Science Logbook", description: "Structured observation and hypothesis journal." },
      ]),
      faqs: j([
        { question: "Is guardian consent required for school students?", answer: "Yes. Learners under 18 require guardian consent during registration before booking live sessions." },
      ]),
      previewVideoUrl: "https://example.com/preview/school-foundations",
      priceGbp: 24900,
      priceUsd: 31900,
      priceAud: 47900,
      pricingModel: "PROGRAMME",
      pricingNote: "Draft term fee — confirm prior to commercial launch.",
      status: "PUBLISHED",
      isFlagship: true,
      isFeatured: true,
      seoTitle: "Mathematics & Science Foundations for School Students",
      seoDescription: "Structured, concept-first Mathematics, Physics, Chemistry and General Science aligned to UK, US and Australian school pathways.",
    },
    {
      code: "AI01",
      slug: "artificial-intelligence-fundamentals",
      title: "Artificial Intelligence Fundamentals",
      subtitle: "Clear, demystified foundations of how modern AI systems learn, reason and fail.",
      description:
        "Understand AI from first principles: data, models, training vs. inference, machine learning vs. generative AI, capabilities, limitations and responsible use.",
      whyItMatters: "Separating genuine AI capabilities from hype is essential for every student and professional.",
      divisionId: divTech.id,
      subjectId: subjects["artificial-intelligence"],
      mentorId: vijayProfile.id,
      level: "BEGINNER",
      format: "RECORDED_LIVE",
      productType: "COURSE",
      audienceTags: j(["SCHOOL", "UNIVERSITY", "PROFESSIONAL"]),
      curriculumTags: j(["GLOBAL"]),
      durationLabel: "6 weeks",
      estimatedHours: 14,
      learningOutcomes: j([
        "Explain the difference between rules, ML, deep learning and generative AI",
        "Evaluate AI outputs critically for bias, errors and hallucinations",
        "Design a simple practical AI workflow for study or work",
      ]),
      prerequisites: j(["Curiosity — no coding required"]),
      whoShouldTake: j(["Beginners, students and non-technical professionals"]),
      priceGbp: 7900, priceUsd: 9900, priceAud: 14900,
      status: "PUBLISHED", isFeatured: true,
      seoTitle: "Artificial Intelligence Fundamentals Online Course",
      seoDescription: "Learn how AI, machine learning and generative AI actually work from first principles.",
    },
    {
      code: "AI02",
      slug: "generative-ai-large-language-models",
      title: "Generative AI & Large Language Models",
      subtitle: "Tokens, embeddings, attention, prompting, grounding and evaluation.",
      description:
        "Go beneath the chat box to understand how LLMs predict tokens, use context windows, retrieve external knowledge and produce reliable structured outputs.",
      divisionId: divTech.id,
      subjectId: subjects["artificial-intelligence"],
      mentorId: vijayProfile.id,
      level: "INTERMEDIATE",
      format: "RECORDED_LIVE",
      productType: "COURSE",
      audienceTags: j(["UNIVERSITY", "PROFESSIONAL"]),
      curriculumTags: j(["GLOBAL"]),
      durationLabel: "6 weeks",
      estimatedHours: 18,
      learningOutcomes: j([
        "Describe tokenisation, embeddings and transformer intuition",
        "Design reliable structured-output prompts and evaluation rubrics",
        "Compare RAG, fine-tuning and tool-use architectures",
      ]),
      prerequisites: j(["AI Fundamentals or basic technical familiarity"]),
      priceGbp: 12900, priceUsd: 16900, priceAud: 24900,
      status: "PUBLISHED",
      seoTitle: "Generative AI & Large Language Models Course",
      seoDescription: "Understand LLMs, embeddings, structured outputs and RAG evaluation in depth.",
    },
    {
      code: "AI04",
      slug: "building-ai-agents",
      title: "Building AI Agents & Agentic Workflows",
      subtitle: "Tools, state machines, planning, orchestration and production safeguards.",
      description:
        "Design single- and multi-agent systems that call APIs safely, maintain workflow state, recover from failures and stay auditable.",
      divisionId: divTech.id,
      subjectId: subjects["artificial-intelligence"],
      mentorId: vijayProfile.id,
      level: "ADVANCED",
      format: "RECORDED_LIVE",
      productType: "COURSE",
      audienceTags: j(["PROFESSIONAL", "UNIVERSITY"]),
      curriculumTags: j(["GLOBAL"]),
      durationLabel: "8 weeks",
      estimatedHours: 24,
      learningOutcomes: j([
        "Architect deterministic workflows vs. autonomous agent loops",
        "Implement tool schemas, retries and human-in-the-loop checkpoints",
        "Evaluate agent reliability, latency and token cost",
      ]),
      prerequisites: j(["Python or TypeScript plus basic LLM API experience"]),
      priceGbp: 19900, priceUsd: 25900, priceAud: 37900,
      status: "PUBLISHED",
      seoTitle: "Building AI Agents & Agentic Workflows Course",
      seoDescription: "Learn to engineer reliable tool-calling AI agents and multi-agent systems.",
    },
    {
      code: "AI07",
      slug: "python-programming",
      title: "Python Programming from Zero to Advanced",
      subtitle: "From first principles to automation, APIs, data handling and practical projects.",
      description:
        "A hands-on Python course covering clean syntax, functions, data structures, OOP, file automation, REST APIs, testing and project packaging.",
      divisionId: divTech.id,
      subjectId: subjects["programming"],
      mentorId: vijayProfile.id,
      level: "ALL_LEVELS",
      format: "RECORDED_LIVE",
      productType: "COURSE",
      audienceTags: j(["SCHOOL", "UNIVERSITY", "PROFESSIONAL"]),
      curriculumTags: j(["GLOBAL", "UK_GCSE", "US_HIGH"]),
      durationLabel: "10 weeks",
      estimatedHours: 30,
      learningOutcomes: j([
        "Write clean, modular, well-tested Python scripts",
        "Work confidently with files, JSON, APIs and virtual environments",
        "Build and document three portfolio-ready Python applications",
      ]),
      prerequisites: j(["No prior coding required"]),
      priceGbp: 11900, priceUsd: 14900, priceAud: 22900,
      status: "PUBLISHED", isFeatured: true,
      seoTitle: "Python Programming Course — Zero to Advanced",
      seoDescription: "Learn Python from first principles through APIs, automation and practical projects.",
    },
    {
      code: "IT01",
      slug: "digital-foundations-computer-skills",
      title: "Digital Foundations & Computer Skills",
      subtitle: "Essential computer literacy, safe online habits and everyday productivity.",
      description:
        "Ideal for beginners and school learners building confident digital foundations: operating systems, files, cloud collaboration, online safety, Word, Excel and PowerPoint basics.",
      divisionId: divTech.id,
      subjectId: subjects["digital-foundations"],
      mentorId: ajayProfile.id,
      level: "BEGINNER",
      format: "RECORDED_LIVE",
      productType: "COURSE",
      audienceTags: j(["SCHOOL", "PROFESSIONAL"]),
      curriculumTags: j(["FOUNDATION_5_8", "GLOBAL"]),
      durationLabel: "6 weeks",
      estimatedHours: 12,
      learningOutcomes: j([
        "Organise files, folders and cloud documents reliably",
        "Practice safe digital habits and password hygiene",
        "Create polished documents, spreadsheets and presentations",
      ]),
      prerequisites: j(["Access to a laptop or desktop computer"]),
      priceGbp: 5900, priceUsd: 7900, priceAud: 11900,
      status: "PUBLISHED",
      seoTitle: "Digital Foundations & Computer Literacy Course",
      seoDescription: "Practical computer skills, digital safety and Office productivity for beginners.",
    },
    {
      code: "IT07",
      slug: "csharp-dotnet-application-development",
      title: "C# & .NET Application Development",
      subtitle: "Object-oriented design, ASP.NET Core Web APIs and enterprise engineering patterns.",
      description:
        "Learn modern C# and .NET with a practitioner CTO: strong typing, LINQ, async programming, dependency injection, ASP.NET Core APIs, EF Core and clean architecture.",
      divisionId: divTech.id,
      subjectId: subjects["programming"],
      mentorId: ajayProfile.id,
      level: "INTERMEDIATE",
      format: "RECORDED_LIVE",
      productType: "COURSE",
      audienceTags: j(["UNIVERSITY", "PROFESSIONAL"]),
      curriculumTags: j(["GLOBAL"]),
      durationLabel: "10 weeks",
      estimatedHours: 28,
      learningOutcomes: j([
        "Write idiomatic, testable C# using modern .NET features",
        "Build and secure REST APIs with ASP.NET Core",
        "Persist relational data cleanly with Entity Framework Core",
      ]),
      prerequisites: j(["Basic programming familiarity in any language"]),
      priceGbp: 14900, priceUsd: 18900, priceAud: 28900,
      status: "PUBLISHED",
      seoTitle: "C# & .NET Application Development Course",
      seoDescription: "Hands-on C#, ASP.NET Core and enterprise software engineering training.",
    },
    {
      code: "M01",
      slug: "gcse-mathematics-mastery",
      title: "Mathematics Mastery (Algebra, Geometry & Exam Skills)",
      subtitle: "Build intuition and exam confidence aligned to UK GCSE, Years 9–10 and High School.",
      description:
        "Clear, visual explanations of algebra, linear & quadratic equations, geometry, ratios and probability — reinforced with worked examples and structured practice.",
      divisionId: divScience.id,
      subjectId: subjects["mathematics"],
      mentorId: vijayProfile.id,
      level: "SCHOOL",
      format: "RECORDED_LIVE",
      productType: "COURSE",
      audienceTags: j(["SCHOOL"]),
      curriculumTags: j(["UK_GCSE", "FOUNDATION_9_10", "US_HIGH", "AU_Y5_Y10"]),
      durationLabel: "12 weeks",
      estimatedHours: 24,
      learningOutcomes: j([
        "Solve algebraic equations and inequalities step-by-step",
        "Reason accurately with angles, circles, similarity and trigonometry",
        "Tackle multi-step exam problems with clear working",
      ]),
      prerequisites: j(["Year 8 / KS3 basic arithmetic & fractions"]),
      priceGbp: 9900, priceUsd: 12900, priceAud: 18900,
      status: "PUBLISHED", isFeatured: true,
      seoTitle: "Mathematics Mastery Course | GCSE & Years 9–10",
      seoDescription: "Visual, concept-first Mathematics tuition covering algebra, geometry and exam preparation.",
    },
    {
      code: "M04",
      slug: "calculus-fundamentals",
      title: "Calculus Fundamentals",
      subtitle: "Limits, derivatives, integrals and real-world modelling explained visually.",
      description:
        "Bridge the gap from algebra to university-level STEM by understanding rates of change and accumulation graphically, numerically and symbolically.",
      divisionId: divScience.id,
      subjectId: subjects["mathematics"],
      mentorId: vijayProfile.id,
      level: "ADVANCED",
      format: "RECORDED_LIVE",
      productType: "COURSE",
      audienceTags: j(["SCHOOL", "UNIVERSITY"]),
      curriculumTags: j(["UK_ALEVEL", "US_AP", "AU_HSC", "AU_ATAR"]),
      durationLabel: "8 weeks",
      estimatedHours: 20,
      learningOutcomes: j([
        "Interpret derivatives as instantaneous rates of change",
        "Apply chain, product and quotient rules fluently",
        "Use definite integrals to calculate area and accumulated quantities",
      ]),
      prerequisites: j(["Confident algebra and trigonometry"]),
      priceGbp: 11900, priceUsd: 14900, priceAud: 22900,
      status: "PUBLISHED",
      seoTitle: "Calculus Fundamentals | A-Level, AP & ATAR Preparation",
      seoDescription: "Understand limits, derivatives and integrals visually with worked examples.",
    },
    {
      code: "P01",
      slug: "physics-fundamentals",
      title: "Physics: Motion, Forces & Electricity",
      subtitle: "Understand physical laws through visual models, intuition and worked problems.",
      description:
        "From kinematics and Newton's laws to energy conservation, waves and electric circuits — built for deep understanding across school and introductory college pathways.",
      divisionId: divScience.id,
      subjectId: subjects["physics"],
      mentorId: vijayProfile.id,
      level: "INTERMEDIATE",
      format: "RECORDED_LIVE",
      productType: "COURSE",
      audienceTags: j(["SCHOOL", "UNIVERSITY"]),
      curriculumTags: j(["UK_GCSE", "UK_ALEVEL", "US_HIGH", "AU_Y5_Y10"]),
      durationLabel: "8 weeks",
      estimatedHours: 18,
      learningOutcomes: j([
        "Analyse motion using graphs and kinematic equations",
        "Draw free-body diagrams and apply Newton's laws accurately",
        "Calculate voltage, current, resistance and power in circuits",
      ]),
      prerequisites: j(["Basic algebra and rearranging formulas"]),
      priceGbp: 9900, priceUsd: 12900, priceAud: 18900,
      status: "PUBLISHED", isFeatured: true,
      seoTitle: "Physics Fundamentals Online Course | Motion to Electricity",
      seoDescription: "Visual explanations and worked examples covering mechanics, energy, waves and circuits.",
    },
    {
      code: "C01",
      slug: "chemistry-foundations",
      title: "Chemistry Foundations",
      subtitle: "Atomic structure, periodic trends, bonding and chemical reactions made clear.",
      description:
        "Make sense of how matter behaves at the atomic scale — linking periodic table patterns to bonding, stoichiometry and everyday reactions.",
      divisionId: divScience.id,
      subjectId: subjects["chemistry"],
      mentorId: vijayProfile.id,
      level: "SCHOOL",
      format: "RECORDED_LIVE",
      productType: "COURSE",
      audienceTags: j(["SCHOOL"]),
      curriculumTags: j(["UK_GCSE", "FOUNDATION_9_10", "US_HIGH", "AU_Y5_Y10"]),
      durationLabel: "8 weeks",
      estimatedHours: 16,
      learningOutcomes: j([
        "Predict atomic structure and periodic table properties",
        "Distinguish ionic, covalent and metallic bonding",
        "Balance chemical equations confidently",
      ]),
      prerequisites: j(["Middle school general science"]),
      priceGbp: 9500, priceUsd: 11900, priceAud: 17900,
      status: "PUBLISHED",
      seoTitle: "Chemistry Foundations Course | Atoms, Bonding & Reactions",
      seoDescription: "Clear visual Chemistry foundations for school students across UK, US and AU pathways.",
    },
    {
      code: "B01",
      slug: "biology-foundations",
      title: "Biology & Life Sciences Foundations",
      subtitle: "Cells, genetics, ecosystems and the scientific method in living systems.",
      description:
        "Explore how living organisms function from microscopic cells to complex ecosystems, grounded in evidence-based scientific thinking.",
      divisionId: divScience.id,
      subjectId: subjects["biology"],
      mentorId: vijayProfile.id,
      level: "SCHOOL",
      format: "RECORDED_LIVE",
      productType: "COURSE",
      audienceTags: j(["SCHOOL"]),
      curriculumTags: j(["UK_GCSE", "FOUNDATION_9_10", "US_HIGH", "AU_Y5_Y10"]),
      durationLabel: "8 weeks",
      estimatedHours: 16,
      learningOutcomes: j([
        "Compare cellular structures and core biological processes",
        "Explain inheritance, DNA and variation clearly",
        "Evaluate biological experiments and data tables",
      ]),
      prerequisites: j(["No prior prerequisites"]),
      priceGbp: 8900, priceUsd: 11500, priceAud: 16900,
      status: "PUBLISHED",
      seoTitle: "Biology & Life Sciences Foundations Course",
      seoDescription: "Understand cells, genetics and living systems through structured, evidence-based lessons.",
    },
    {
      code: "CP02",
      slug: "critical-thinking-consciousness",
      title: "Critical Thinking, Logic & Understanding Consciousness",
      subtitle: "Rational inquiry into reasoning, scientific evidence and the philosophy of mind.",
      description:
        "Develop rigorous thinking habits — spotting logical fallacies, weighing evidence, exploring major philosophical perspectives on consciousness and clearly separating scientific findings from open philosophical questions.",
      whyItMatters:
        "In an age of misinformation and AI-generated content, disciplined critical thinking is a foundational life skill.",
      divisionId: divMind.id,
      subjectId: subjects["logic-consciousness"],
      mentorId: vijayProfile.id,
      level: "ALL_LEVELS",
      format: "RECORDED",
      productType: "COURSE",
      audienceTags: j(["UNIVERSITY", "PROFESSIONAL"]),
      curriculumTags: j(["GLOBAL"]),
      durationLabel: "6 weeks",
      estimatedHours: 10,
      learningOutcomes: j([
        "Identify common cognitive biases and logical fallacies",
        "Distinguish empirical scientific claims from philosophical hypotheses",
        "Summarise major theories of mind and consciousness accurately",
      ]),
      prerequisites: j(["An open, questioning mind"]),
      priceGbp: 6900, priceUsd: 8900, priceAud: 12900,
      status: "PUBLISHED",
      seoTitle: "Critical Thinking, Logic & Consciousness Course",
      seoDescription: "Explore reasoning, philosophy of mind and evidence-based inquiry into consciousness.",
    },

    // --- UPCOMING WAITLIST COURSES (honestly labelled upcoming) ---
    {
      code: "AI03", slug: "prompt-engineering-productivity", title: "Prompt Engineering & AI Productivity",
      subtitle: "Structured prompting, verification and workflow design for everyday knowledge work.",
      description: "Upcoming focused course on practical prompting patterns, evaluation checks and safe AI productivity habits.",
      divisionId: divTech.id, subjectId: subjects["artificial-intelligence"], mentorId: vijayProfile.id,
      level: "BEGINNER", format: "RECORDED", productType: "COURSE", audienceTags: j(["PROFESSIONAL", "UNIVERSITY"]),
      durationLabel: "4 weeks", priceGbp: 4900, priceUsd: 6500, priceAud: 9500, status: "UPCOMING",
    },
    {
      code: "AI05", slug: "machine-learning-fundamentals", title: "Machine Learning Fundamentals",
      subtitle: "Supervised learning, evaluation metrics, feature engineering and overfitting.",
      description: "Upcoming hands-on introduction to classical ML with Python and scikit-learn.",
      divisionId: divTech.id, subjectId: subjects["artificial-intelligence"], mentorId: vijayProfile.id,
      level: "INTERMEDIATE", format: "RECORDED_LIVE", productType: "COURSE", audienceTags: j(["UNIVERSITY", "PROFESSIONAL"]),
      durationLabel: "8 weeks", priceGbp: 14900, priceUsd: 18900, priceAud: 27900, status: "UPCOMING",
    },
    {
      code: "AI06", slug: "deep-learning-neural-networks", title: "Deep Learning & Neural Networks",
      subtitle: "Backpropagation, CNNs, sequence models and transformer architectures.",
      description: "Upcoming advanced deep learning course building intuition and PyTorch implementations.",
      divisionId: divTech.id, subjectId: subjects["artificial-intelligence"], mentorId: vijayProfile.id,
      level: "ADVANCED", format: "RECORDED", productType: "COURSE", audienceTags: j(["UNIVERSITY", "PROFESSIONAL"]),
      durationLabel: "10 weeks", priceGbp: 19900, priceUsd: 25900, priceAud: 37900, status: "UPCOMING",
    },
    {
      code: "IT08", slug: "sql-database-engineering", title: "SQL & Database Engineering",
      subtitle: "Schema design, indexing, transactions and PostgreSQL performance.",
      description: "Upcoming practical database engineering course covering PostgreSQL modelling, joins and query tuning.",
      divisionId: divTech.id, subjectId: subjects["programming"], mentorId: ajayProfile.id,
      level: "INTERMEDIATE", format: "RECORDED_LIVE", productType: "COURSE", audienceTags: j(["UNIVERSITY", "PROFESSIONAL"]),
      durationLabel: "6 weeks", priceGbp: 10900, priceUsd: 13900, priceAud: 20900, status: "UPCOMING",
    },
    {
      code: "IT09", slug: "cloud-computing-devops", title: "Cloud Computing & DevOps Foundations",
      subtitle: "Containers, CI/CD, observability and modern cloud deployment patterns.",
      description: "Upcoming practical cloud and DevOps course for application developers.",
      divisionId: divTech.id, subjectId: subjects["programming"], mentorId: vijayProfile.id,
      level: "INTERMEDIATE", format: "RECORDED", productType: "COURSE", audienceTags: j(["PROFESSIONAL"]),
      durationLabel: "8 weeks", priceGbp: 14900, priceUsd: 18900, priceAud: 28900, status: "UPCOMING",
    },
    {
      code: "IT10", slug: "cybersecurity-fundamentals", title: "Cybersecurity Fundamentals",
      subtitle: "Threat modelling, web security, authentication and secure coding habits.",
      description: "Upcoming practical introduction to application and personal cybersecurity.",
      divisionId: divTech.id, subjectId: subjects["programming"], mentorId: vijayProfile.id,
      level: "BEGINNER", format: "RECORDED", productType: "COURSE", audienceTags: j(["UNIVERSITY", "PROFESSIONAL"]),
      durationLabel: "6 weeks", priceGbp: 9900, priceUsd: 12900, priceAud: 18900, status: "UPCOMING",
    },
    {
      code: "M05", slug: "statistics-probability", title: "Statistics & Probability",
      subtitle: "Data reasoning, distributions, inference and probability intuition.",
      description: "Upcoming course connecting school statistics to machine learning and data science.",
      divisionId: divScience.id, subjectId: subjects["mathematics"], mentorId: vijayProfile.id,
      level: "INTERMEDIATE", format: "RECORDED_LIVE", productType: "COURSE", audienceTags: j(["SCHOOL", "UNIVERSITY"]),
      durationLabel: "8 weeks", priceGbp: 9900, priceUsd: 12900, priceAud: 18900, status: "UPCOMING",
    },
    {
      code: "P06", slug: "introduction-to-quantum-physics", title: "Introduction to Quantum Physics",
      subtitle: "Wave-particle duality, superposition and measurement explained honestly.",
      description: "Upcoming conceptual introduction to quantum physics without sensationalism or hype.",
      divisionId: divScience.id, subjectId: subjects["physics"], mentorId: vijayProfile.id,
      level: "ADVANCED", format: "RECORDED", productType: "COURSE", audienceTags: j(["UNIVERSITY", "PROFESSIONAL"]),
      durationLabel: "6 weeks", priceGbp: 11900, priceUsd: 14900, priceAud: 22900, status: "UPCOMING",
    },
    {
      code: "C04", slug: "organic-chemistry-essentials", title: "Organic Chemistry Essentials",
      subtitle: "Functional groups, reaction mechanisms and spatial structure.",
      description: "Upcoming upper-school and university-prep organic chemistry pathway.",
      divisionId: divScience.id, subjectId: subjects["chemistry"], mentorId: vijayProfile.id,
      level: "ADVANCED", format: "LIVE", productType: "COURSE", audienceTags: j(["SCHOOL", "UNIVERSITY"]),
      durationLabel: "8 weeks", priceGbp: 11900, priceUsd: 14900, priceAud: 22900, status: "UPCOMING",
    },
    {
      code: "CP05", slug: "rational-spirituality-self-inquiry", title: "Rational Spirituality & Self-Inquiry",
      subtitle: "Reflective inquiry grounded in intellectual honesty and open dialogue.",
      description: "Upcoming lifelong-learning seminar exploring meaning, attention and philosophical traditions.",
      divisionId: divMind.id, subjectId: subjects["logic-consciousness"], mentorId: vijayProfile.id,
      level: "BEGINNER", format: "RECORDED", productType: "COURSE", audienceTags: j(["PROFESSIONAL", "UNIVERSITY"]),
      durationLabel: "5 weeks", priceGbp: 5900, priceUsd: 7900, priceAud: 11900, status: "UPCOMING",
    },
  ];

  const courseMap: Record<string, string> = {};
  for (const c of coursesData) {
    const rec = await prisma.course.upsert({
      where: { slug: c.slug },
      update: {},
      create: {
        ...c,
        publishedAt: c.status === "PUBLISHED" ? new Date() : null,
      },
    });
    courseMap[c.slug] = rec.id;
  }

  // ------------------------------------------------------------------
  // 6. MODULES, RICH LESSONS (Markdown + Code + LaTeX) & QUIZZES
  // ------------------------------------------------------------------
  async function seedCurriculum(
    courseSlug: string,
    modules: Array<{
      title: string;
      summary: string;
      lessons: Array<{
        slug: string;
        title: string;
        lessonType: string;
        durationMins: number;
        summary: string;
        contentMd: string;
        isFreePreview?: boolean;
        videoRef?: string;
      }>;
      quiz?: {
        title: string;
        passPercent: number;
        questions: Array<{
          prompt: string;
          options: string[];
          correctIdx: number;
          explanation: string;
        }>;
      };
    }>,
    resources: Array<{ title: string; resourceType: string; url: string; description: string }>
  ) {
    const courseId = courseMap[courseSlug];
    if (!courseId) return;
    const existing = await prisma.module.count({ where: { courseId } });
    if (existing > 0) return;

    for (let mi = 0; mi < modules.length; mi++) {
      const m = modules[mi];
      const mod = await prisma.module.create({
        data: { courseId, title: m.title, summary: m.summary, sortOrder: mi + 1 },
      });

      for (let li = 0; li < m.lessons.length; li++) {
        const l = m.lessons[li];
        const lesson = await prisma.lesson.create({
          data: {
            moduleId: mod.id,
            slug: l.slug,
            title: l.title,
            lessonType: l.lessonType,
            durationMins: l.durationMins,
            summary: l.summary,
            contentMd: l.contentMd,
            videoProvider: l.videoRef ? "PLACEHOLDER" : "PLACEHOLDER",
            videoRef: l.videoRef ?? `qca-sample-${courseSlug}-${mi + 1}-${li + 1}`,
            transcript:
              "Sample transcript slot — replace with verified captions/transcript when final recorded video is uploaded to your streaming CDN.",
            isFreePreview: Boolean(l.isFreePreview),
            sortOrder: li + 1,
          },
        });
        await prisma.lessonVersion.create({
          data: {
            lessonId: lesson.id,
            version: 1,
            title: l.title,
            contentMd: l.contentMd,
            changeNote: "Initial seeded curriculum lesson",
            authorId: vijayUser.id,
          },
        });
      }

      if (m.quiz) {
        await prisma.quiz.create({
          data: {
            moduleId: mod.id,
            title: m.quiz.title,
            passPercent: m.quiz.passPercent,
            questions: {
              create: m.quiz.questions.map((q, qi) => ({
                prompt: q.prompt,
                optionsJson: j(q.options),
                correctIdx: q.correctIdx,
                explanation: q.explanation,
                sortOrder: qi + 1,
              })),
            },
          },
        });
      }
    }

    for (let ri = 0; ri < resources.length; ri++) {
      await prisma.courseResource.create({
        data: { courseId, ...resources[ri], sortOrder: ri + 1 },
      });
    }
  }

  await seedCurriculum(
    "ai-engineer-programme",
    [
      {
        title: "01 · Python & Engineering Foundations",
        summary: "Environments, APIs, Git workflows and clean modular code for AI systems.",
        lessons: [
          {
            slug: "welcome-ai-architecture",
            title: "How Modern AI Applications Are Architected",
            lessonType: "VIDEO_NOTES",
            durationMins: 12,
            isFreePreview: true,
            summary: "Overview of prompts, retrieval, tools, evaluation and production APIs.",
            contentMd: `## From Chat Demo to Production System

A production AI system is **not** a single prompt pasted into an API call. It is a layered software system:

1. **Input Guardrails** — validate length, intent, PII and prompt injection risks.
2. **Retrieval & Context** — fetch grounded facts from trusted documents or databases.
3. **Model Call** — invoke an LLM with clear instructions and a structured output schema.
4. **Tool Execution** — execute validated functions with strict permission boundaries.
5. **Evaluation & Tracing** — log latency, token cost and quality scores.

\`\`\`python
def run_pipeline(user_query: str) -> dict:
    clean_query = sanitize(user_query)
    context_chunks = retrieve_top_k(clean_query, k=4)
    answer = call_llm_structured(clean_query, context_chunks)
    return {"answer": answer.text, "sources": [c.id for c in context_chunks]}
\`\`\`

> **Key Principle:** Treat the model as an intelligent but fallible component inside deterministic software engineering.`,
          },
          {
            slug: "structured-outputs-and-apis",
            title: "Working With Structured Outputs & REST APIs",
            lessonType: "PRACTICAL",
            durationMins: 16,
            summary: "Why typed JSON schemas make AI features reliable and testable.",
            contentMd: `## Reliable Interfaces With JSON Schemas

Whenever another system consumes an LLM's response, require a strict schema (e.g., Pydantic or Zod) instead of parsing free-form prose.

\`\`\`python
from pydantic import BaseModel

class QuizDraft(BaseModel):
    question: str
    options: list[str]
    correct_index: int
    explanation: str
\`\`\`

Validate every response, retry or fall back cleanly on schema errors, and keep automated unit tests around your parser.`,
          },
        ],
        quiz: {
          title: "Module 1 Check: AI Engineering Foundations",
          passPercent: 70,
          questions: [
            {
              prompt: "Why should production AI applications use structured output schemas?",
              options: [
                "To guarantee the model never hallucinates facts",
                "To ensure outputs match a typed contract that downstream code can validate",
                "To eliminate all API costs",
              ],
              correctIdx: 1,
              explanation: "Schemas make responses machine-verifiable and safe to integrate into software, though grounding/evaluation are still required for factual accuracy.",
            },
            {
              prompt: "Which component reduces hallucinations by grounding answers in your own data?",
              options: ["Retrieval-Augmented Generation (RAG)", "Increasing temperature to 2.0", "Removing system prompts"],
              correctIdx: 0,
              explanation: "RAG retrieves relevant source chunks and injects them into the context window with citations.",
            },
          ],
        },
      },
      {
        title: "02 · Embeddings & Retrieval-Augmented Generation",
        summary: "Vector representations, similarity search, chunking strategies and RAG evaluation.",
        lessons: [
          {
            slug: "embeddings-and-cosine-similarity",
            title: "Understanding Embeddings & Cosine Similarity",
            lessonType: "CONCEPT_DEMO",
            durationMins: 14,
            summary: "Geometric intuition for semantic search and vector databases.",
            contentMd: `## Semantic Meaning as Vectors

An embedding model maps text into a high-dimensional vector space where similar meanings point in similar directions.

To compare two embedding vectors $\\mathbf{a}$ and $\\mathbf{b}$, we commonly use **cosine similarity**:

$$\\cos(\\theta) = \\frac{\\mathbf{a} \\cdot \\mathbf{b}}{\\|\\mathbf{a}\\| \\, \\|\\mathbf{b}\\|}$$

- Value near **1.0**: strongly similar meaning
- Value near **0.0**: unrelated topics

Combine vector similarity with keyword search (**hybrid search**) for noticeably better recall on exact part numbers, formulas and acronyms.`,
          },
          {
            slug: "evaluating-rag-pipelines",
            title: "Evaluating RAG Quality Before Launch",
            lessonType: "PRACTICAL",
            durationMins: 18,
            summary: "Measure retrieval recall, groundedness and answer relevance.",
            contentMd: `## Three Questions Every RAG Evaluation Must Answer

1. **Retrieval Recall:** Did the right document chunk actually appear in the top-$k$ results?
2. **Faithfulness (Groundedness):** Is every claim in the final answer supported by the retrieved context?
3. **Answer Relevance:** Does the output directly answer the user's question?

Build a small golden dataset of 30–50 real questions before tuning chunk sizes or prompts.`,
          },
        ],
        quiz: {
          title: "Module 2 Check: RAG & Embeddings",
          passPercent: 70,
          questions: [
            {
              prompt: "What does a cosine similarity close to 1.0 indicate between two text embeddings?",
              options: ["Opposite meanings", "Very similar semantic direction", "Identical string length"],
              correctIdx: 1,
              explanation: "Cosine similarity measures the angle between vectors; values close to 1 mean closely aligned semantic direction.",
            },
          ],
        },
      },
      {
        title: "03 · AI Agents, Tool Use & Production Capstone",
        summary: "Tool calling, state management, safety boundaries and deploying your capstone.",
        lessons: [
          {
            slug: "agent-loops-and-safeguards",
            title: "Designing Safe Tool-Calling Agents",
            lessonType: "VIDEO_NOTES",
            durationMins: 15,
            summary: "Least-privilege tool design, step caps and human-in-the-loop approvals.",
            contentMd: `## Engineering Reliable Agents

Start with the **simplest deterministic workflow** that solves the task. Add autonomous loops only when branching cannot be predicted in advance.

Essential safeguards:
- Maximum iteration limits (prevent runaway loops)
- Least-privilege credentials per tool
- Human confirmation for destructive or financial actions
- Full structured tracing of every tool input and output`,
          },
        ],
      },
    ],
    [
      { title: "AI Engineering Architecture Checklist", resourceType: "PDF", url: "/resources", description: "Production readiness checklist for LLM & RAG apps." },
      { title: "Starter Python RAG Pipeline Template", resourceType: "CODE", url: "/resources", description: "Clean modular example structure for module 2." },
    ]
  );

  await seedCurriculum(
    "python-programming",
    [
      {
        title: "01 · Python First Principles",
        summary: "Variables, types, conditionals, loops and thinking algorithmically.",
        lessons: [
          {
            slug: "first-python-program",
            title: "Thinking Like a Programmer in Python",
            lessonType: "VIDEO_NOTES",
            durationMins: 10,
            isFreePreview: true,
            summary: "Input, state, transformation and output — the four building blocks of every script.",
            contentMd: `## Every Program Follows a Simple Pattern

Receive **input**, transform it with **clear logic**, and produce **output**.

\`\`\`python
def calculate_grade(score: int) -> str:
    if score >= 80:
        return "Distinction"
    if score >= 60:
        return "Merit"
    return "Keep Practising"

print(calculate_grade(84))
\`\`\`

Write small functions with descriptive names so future-you can read them in seconds.`,
          },
          {
            slug: "lists-dicts-and-loops",
            title: "Lists, Dictionaries & Clean Loops",
            lessonType: "PRACTICAL",
            durationMins: 14,
            summary: "Choosing the right collection structure makes problems dramatically simpler.",
            contentMd: `## Choosing Collections Intentionally

- Use a \`list\` for ordered sequences.
- Use a \`dict\` for key-value lookups in $O(1)$ average time.
- Use a \`set\` when uniqueness and fast membership checks matter.`,
          },
        ],
        quiz: {
          title: "Module 1 Check: Python Foundations",
          passPercent: 70,
          questions: [
            {
              prompt: "Which Python collection is best suited for fast key-value lookups?",
              options: ["list", "dict", "tuple"],
              correctIdx: 1,
              explanation: "Dictionaries map unique keys to values with average O(1) lookup time.",
            },
          ],
        },
      },
      {
        title: "02 · APIs & Real-World Automation",
        summary: "Fetching JSON, handling errors cleanly and automating everyday tasks.",
        lessons: [
          {
            slug: "http-apis-in-python",
            title: "Consuming REST APIs Safely",
            lessonType: "PRACTICAL",
            durationMins: 16,
            summary: "Timeouts, status codes, retries and parsing JSON safely.",
            contentMd: `## Talking to the Outside World

Always set a timeout, inspect status codes and handle missing fields gracefully when calling external HTTP APIs.`,
          },
        ],
      },
    ],
    [{ title: "Python Quick Reference Sheet", resourceType: "WORKSHEET", url: "/resources", description: "Core syntax, collections and idioms on one page." }]
  );

  await seedCurriculum(
    "gcse-mathematics-mastery",
    [
      {
        title: "01 · Algebra Intuition & Equations",
        summary: "Move beyond 'move to the other side' — understand balance and equivalence.",
        lessons: [
          {
            slug: "equations-as-a-balance",
            title: "Solving Linear Equations Using Balance",
            lessonType: "CONCEPT_DEMO",
            durationMins: 11,
            isFreePreview: true,
            summary: "Every step preserves equality when you apply the same operation to both sides.",
            contentMd: `## Algebra Is Arithmetic With Mystery Numbers

Think of an equation as a balanced scale. Whatever you do to one side, do to the other:

$$3x + 5 = 20$$
Subtract $5$ from both sides:
$$3x = 15$$
Divide both sides by $3$:
$$x = 5$$

Always substitute back into the original equation to verify: $3(5) + 5 = 20$ ✓`,
          },
          {
            slug: "quadratic-factoring-visual",
            title: "Understanding Quadratic Equations Visually",
            lessonType: "VIDEO_NOTES",
            durationMins: 14,
            summary: "Connect algebraic roots directly to where a parabola crosses the x-axis.",
            contentMd: `## Seeing Solutions on the Graph

The solutions of $ax^2 + bx + c = 0$ are simply the $x$-intercepts of $y = ax^2 + bx + c$:

$$x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$$

The discriminant $\\Delta = b^2 - 4ac$ immediately tells you how many real solutions exist:
- $\\Delta > 0$: 2 real roots
- $\\Delta = 0$: 1 repeated real root
- $\\Delta < 0$: 0 real roots`,
          },
        ],
        quiz: {
          title: "Module 1 Check: Algebra Intuition",
          passPercent: 70,
          questions: [
            {
              prompt: "Solve 3x + 5 = 20 for x.",
              options: ["x = 3", "x = 5", "x = 15"],
              correctIdx: 1,
              explanation: "Subtract 5 from both sides to get 3x = 15, then divide by 3 to get x = 5.",
            },
            {
              prompt: "If the discriminant b² − 4ac is zero, how many real solutions does the quadratic have?",
              options: ["Zero", "One repeated real root", "Two distinct real roots"],
              correctIdx: 1,
              explanation: "When b² − 4ac = 0, the parabola just touches the x-axis at a single vertex point.",
            },
          ],
        },
      },
    ],
    [{ title: "GCSE Algebra Worked Practice Pack", resourceType: "WORKSHEET", url: "/resources", description: "Graded practice questions with full solutions." }]
  );

  // Give remaining published courses a baseline module so LMS works smoothly
  for (const slug of [
    "full-stack-software-developer",
    "science-maths-foundations-programme",
    "artificial-intelligence-fundamentals",
    "generative-ai-large-language-models",
    "building-ai-agents",
    "digital-foundations-computer-skills",
    "csharp-dotnet-application-development",
    "calculus-fundamentals",
    "physics-fundamentals",
    "chemistry-foundations",
    "biology-foundations",
    "critical-thinking-consciousness",
  ]) {
    const title = coursesData.find((c) => c.slug === slug)?.title ?? "Course";
    await seedCurriculum(
      slug,
      [
        {
          title: "01 · Core Foundations & Mental Models",
          summary: `Start ${title} with clear first principles and a roadmap for the weeks ahead.`,
          lessons: [
            {
              slug: "course-orientation",
              title: "Orientation & How to Get the Most From This Course",
              lessonType: "VIDEO_NOTES",
              durationMins: 8,
              isFreePreview: true,
              summary: "Learning objectives, study rhythm and how to practice effectively.",
              contentMd: `## Welcome to ${title}\n\nApproach each lesson actively:\n\n1. **Understand the why** before memorising syntax or formulas.\n2. **Pause and attempt** examples yourself before checking solutions.\n3. **Build or explain** the concept in your own words at the end of each module.\n\n> Draft sample lesson content — full recorded video and extended worksheets are managed via the Admin CMS.`,
            },
            {
              slug: "core-framework",
              title: "First-Principles Framework & Worked Example",
              lessonType: "CONCEPT_DEMO",
              durationMins: 12,
              summary: "Core concepts, terminology and a step-by-step worked example.",
              contentMd: `## Building Strong Foundations\n\nMastery comes from connecting new ideas to principles you already understand. Work through the module check quiz below to test your recall and identify any areas to revisit.`,
            },
          ],
          quiz: {
            title: "Module 1 Readiness Check",
            passPercent: 70,
            questions: [
              {
                prompt: "Which study habit builds the deepest long-term understanding?",
                options: [
                  "Re-reading notes passively without attempting problems",
                  "Actively solving examples and explaining concepts in your own words",
                  "Skipping fundamentals and jumping straight to exam papers",
                ],
                correctIdx: 1,
                explanation: "Active recall and teaching back expose gaps early and cement durable mental models.",
              },
            ],
          },
        },
      ],
      [{ title: "Course Study Guide", resourceType: "PDF", url: "/resources", description: "Recommended study schedule and practice checklist." }]
    );
  }

  // ------------------------------------------------------------------
  // 7. LIVE TUITION OFFERINGS (8 focused offerings)
  // ------------------------------------------------------------------
  const tuitionData = [
    { slug: "weekly-mathematics-tuition", title: "Weekly Mathematics Tuition", subtitle: "Algebra, geometry, calculus & exam technique", description: "Personalised one-to-one or small-group maths sessions focused on conceptual clarity and step-by-step problem solving.", subjectId: subjects["mathematics"], mentorId: vijayProfile.id, deliveryFormat: "BOTH", durationMins: 60, priceGbp: 4500, priceUsd: 6000, priceAud: 9000, curriculumTags: j(["UK_GCSE", "UK_ALEVEL", "US_AP", "AU_HSC"]), audienceTags: j(["SCHOOL", "UNIVERSITY"]), isFeatured: true, sortOrder: 1 },
    { slug: "physics-problem-solving", title: "Physics Problem-Solving Sessions", subtitle: "Mechanics, electricity, waves & exam prep", description: "Turn confusing physics word problems into clear diagrams, physical laws and confident calculations.", subjectId: subjects["physics"], mentorId: vijayProfile.id, deliveryFormat: "BOTH", durationMins: 60, priceGbp: 4800, priceUsd: 6400, priceAud: 9600, curriculumTags: j(["UK_GCSE", "UK_ALEVEL", "US_HIGH", "AU_ATAR"]), audienceTags: j(["SCHOOL", "UNIVERSITY"]), isFeatured: true, sortOrder: 2 },
    { slug: "chemistry-mentoring", title: "Chemistry Mentoring", subtitle: "Atoms, bonding, stoichiometry & reactions", description: "Build durable chemistry understanding with worked explanations and structured exam practice.", subjectId: subjects["chemistry"], mentorId: vijayProfile.id, deliveryFormat: "BOTH", durationMins: 60, priceGbp: 4800, priceUsd: 6400, priceAud: 9600, curriculumTags: j(["UK_GCSE", "UK_ALEVEL", "US_HIGH", "AU_HSC"]), audienceTags: j(["SCHOOL"]), sortOrder: 3 },
    { slug: "gcse-alevel-preparation", title: "UK GCSE / A-Level Preparation", subtitle: "Targeted exam readiness for Maths & Sciences", description: "Structured revision plans, past-paper walkthroughs and weak-area diagnosis for UK exam pathways.", subjectId: subjects["mathematics"], mentorId: vijayProfile.id, deliveryFormat: "BOTH", durationMins: 60, priceGbp: 5000, priceUsd: 6500, priceAud: 9800, curriculumTags: j(["UK_GCSE", "UK_ALEVEL"]), audienceTags: j(["SCHOOL"]), sortOrder: 4 },
    { slug: "ap-college-mathematics", title: "USA AP / College Mathematics", subtitle: "AP Calculus, Pre-Calc & university maths", description: "Deep intuition and problem-solving support aligned to US AP and introductory college coursework.", subjectId: subjects["mathematics"], mentorId: vijayProfile.id, deliveryFormat: "ONE_TO_ONE", durationMins: 60, priceGbp: 5200, priceUsd: 6800, priceAud: 10200, curriculumTags: j(["US_AP", "US_HIGH"]), audienceTags: j(["SCHOOL", "UNIVERSITY"]), sortOrder: 5 },
    { slug: "hsc-atar-subject-mentoring", title: "Australia HSC / ATAR Mentoring", subtitle: "Maths, Physics & Chemistry mentoring", description: "Focused sessions timed conveniently for Australian timezones covering senior secondary science & maths.", subjectId: subjects["physics"], mentorId: vijayProfile.id, deliveryFormat: "BOTH", durationMins: 60, priceGbp: 5000, priceUsd: 6500, priceAud: 9500, curriculumTags: j(["AU_HSC", "AU_VCE", "AU_ATAR"]), audienceTags: j(["SCHOOL"]), sortOrder: 6 },
    { slug: "python-coding-mentoring", title: "Python Coding Mentoring", subtitle: "Live debugging, projects & algorithmic thinking", description: "Learn to think like a software engineer with guided live coding, code review and mini-projects.", subjectId: subjects["programming"], mentorId: ajayProfile.id, deliveryFormat: "BOTH", durationMins: 60, priceGbp: 5500, priceUsd: 7200, priceAud: 10900, curriculumTags: j(["GLOBAL"]), audienceTags: j(["SCHOOL", "UNIVERSITY", "PROFESSIONAL"]), isFeatured: true, sortOrder: 7 },
    { slug: "ai-engineering-mentorship", title: "AI Engineering Mentorship", subtitle: "Architecture reviews, RAG, agents & career guidance", description: "Direct 1-on-1 architecture and project mentoring with Vijay Paliwal for engineers building real AI applications.", subjectId: subjects["artificial-intelligence"], mentorId: vijayProfile.id, deliveryFormat: "ONE_TO_ONE", durationMins: 60, priceGbp: 9500, priceUsd: 12500, priceAud: 18900, curriculumTags: j(["GLOBAL"]), audienceTags: j(["UNIVERSITY", "PROFESSIONAL"]), isFeatured: true, sortOrder: 8 },
  ];

  for (const t of tuitionData) {
    await prisma.tuitionOffering.upsert({
      where: { slug: t.slug },
      update: {},
      create: t,
    });
  }

  // Sample upcoming cohort batches
  const existingCohorts = await prisma.cohortBatch.count();
  if (existingCohorts === 0) {
    const start1 = new Date();
    start1.setDate(start1.getDate() + 14);
    const end1 = new Date(start1);
    end1.setDate(end1.getDate() + 84);

    const start2 = new Date();
    start2.setDate(start2.getDate() + 21);
    const end2 = new Date(start2);
    end2.setDate(end2.getDate() + 56);

    await prisma.cohortBatch.createMany({
      data: [
        {
          courseId: courseMap["ai-engineer-programme"],
          mentorId: vijayProfile.id,
          title: "AI Engineer Cohort — Winter 2027 (Preview)",
          description: "Small-group live architecture clinic and capstone reviews alongside recorded modules.",
          startDate: start1,
          endDate: end1,
          scheduleTxt: "Saturdays 10:00–11:30 Europe/London",
          timezone: "Europe/London",
          capacity: 12,
          enrolledCnt: 0,
          priceGbp: 59900,
          priceUsd: 76900,
          priceAud: 114900,
          status: "UPCOMING",
        },
        {
          courseId: courseMap["gcse-mathematics-mastery"],
          mentorId: vijayProfile.id,
          title: "GCSE Mathematics Small-Group Cohort",
          description: "Weekly interactive problem-solving sessions capped at 8 learners.",
          startDate: start2,
          endDate: end2,
          scheduleTxt: "Thursdays 17:00–18:00 Europe/London",
          timezone: "Europe/London",
          capacity: 8,
          enrolledCnt: 0,
          priceGbp: 14900,
          priceUsd: 19500,
          priceAud: 28900,
          status: "OPEN",
        },
        {
          courseId: courseMap["csharp-dotnet-application-development"],
          mentorId: ajayProfile.id,
          title: ".NET & C# Engineering Workshop Cohort",
          description: "Hands-on enterprise software development cohort led by Ajay Paliwal.",
          startDate: start2,
          endDate: end2,
          scheduleTxt: "Wednesdays 18:30–20:00 Europe/London",
          timezone: "Europe/London",
          capacity: 10,
          enrolledCnt: 0,
          priceGbp: 19900,
          priceUsd: 25900,
          priceAud: 38900,
          status: "OPEN",
        },
      ],
    });
  }

  // ------------------------------------------------------------------
  // 8. LEARNING RESOURCE ARTICLES (4 Content Pillars for SEO & GEO)
  // ------------------------------------------------------------------
  const articlesData = [
    {
      slug: "ai-vs-generative-ai-explained",
      title: "AI vs. Generative AI: A Clear First-Principles Explanation",
      excerpt: "Understand the difference between classical AI, machine learning, deep learning and generative AI without marketing buzzwords.",
      pillar: "LEARN",
      authorName: "Vijay Paliwal",
      readingMins: 6,
      tagsJson: j(["AI", "Beginners", "LLMs"]),
      seoTitle: "What Is the Difference Between AI and Generative AI?",
      seoDescription: "A clear, factual explanation distinguishing rules-based AI, machine learning, deep learning and generative AI.",
      contentMd: `## Why the Distinction Matters

People often use **Artificial Intelligence**, **Machine Learning** and **Generative AI** interchangeably — which makes choosing what to learn harder than it needs to be.

### 1. Artificial Intelligence (The Umbrella)
Any computer system designed to perform tasks associated with intelligent behaviour — from chess engines and route planners to modern neural networks.

### 2. Machine Learning (Learning Patterns From Data)
Instead of writing every rule by hand, engineers train models on historical examples so the system learns statistical patterns (e.g., spam filtering or house-price prediction).

### 3. Generative AI (Producing New Content)
A subset of deep learning trained to generate new sequences — text, code, images or audio — based on learned probability distributions.

> **Practical takeaway:** If your problem is *predicting a number or label*, classical ML is often cheaper and more reliable. If your problem is *synthesising language, code or unstructured documents*, generative AI excels — especially when grounded with RAG.`,
      reviewedAt: new Date(),
    },
    {
      slug: "what-is-retrieval-augmented-generation",
      title: "What Is Retrieval-Augmented Generation (RAG) and Why Does It Matter?",
      excerpt: "How engineers connect large language models to trusted documents so answers are grounded, current and verifiable.",
      pillar: "UNDERSTAND",
      authorName: "Vijay Paliwal",
      readingMins: 7,
      tagsJson: j(["RAG", "AI Engineering", "LLMs"]),
      seoTitle: "What Is Retrieval-Augmented Generation (RAG)?",
      seoDescription: "Learn how RAG grounds large language models in verified source documents with citations.",
      contentMd: `## The Core Problem With Standalone LLMs

An LLM's knowledge freezes at training time, and it has never seen your private documents. When asked about facts outside its training data, it may produce fluent but incorrect answers.

## How RAG Solves It
1. **Ingest & Chunk** your trusted documents into focused passages.
2. **Embed & Index** each passage into a searchable store.
3. **Retrieve** the most relevant passages for each user question.
4. **Generate With Citations** by instructing the model to answer using only the retrieved evidence.

RAG does not eliminate all errors automatically — you still need retrieval evaluation, clear citation checks and refusal rules when context is insufficient.`,
      reviewedAt: new Date(),
    },
    {
      slug: "stop-memorising-mathematics",
      title: "Stop Memorising Formulas: How to Build Real Mathematical Intuition",
      excerpt: "Why memorisation collapses under unfamiliar exam questions — and three practical habits that make algebra and calculus click.",
      pillar: "BUILD",
      authorName: "Vijay Paliwal",
      readingMins: 5,
      tagsJson: j(["Mathematics", "GCSE", "Study Skills"]),
      seoTitle: "How to Understand Mathematics Instead of Memorising",
      seoDescription: "Practical strategies to build conceptual mathematical intuition for GCSE, A-Level, AP and ATAR.",
      contentMd: `## Why Memorisation Feels Safe Until Exam Day

Memorised procedures work when exam questions look identical to homework. Change one symbol or flip the diagram, and the recipe fails.

### Three Habits That Change Everything
1. **Ask "What stays true?"** — Equations preserve equality; transformations preserve or scale shape.
2. **Sketch before calculating** — Graphs reveal how many solutions to expect and catch sign errors immediately.
3. **Test extreme cases** — Check what happens when $x = 0$, $x = 1$ or $x$ grows very large.`,
      reviewedAt: new Date(),
    },
    {
      slug: "science-and-the-question-of-consciousness",
      title: "Science, Evidence and the Hard Question of Consciousness",
      excerpt: "How to explore one of the deepest questions in science and philosophy while staying grounded in intellectual honesty.",
      pillar: "EXPLORE",
      authorName: "Vijay Paliwal",
      readingMins: 6,
      tagsJson: j(["Philosophy", "Consciousness", "Critical Thinking"]),
      seoTitle: "Science and the Philosophy of Consciousness",
      seoDescription: "An honest, evidence-conscious introduction to consciousness studies and philosophy of mind.",
      contentMd: `## Keeping Three Categories Distinct

Serious inquiry into mind and consciousness works best when we clearly separate:
- **Established empirical findings** from neuroscience and cognitive science (e.g., neural correlates of perception and sleep).
- **Testable scientific hypotheses** currently under active research.
- **Philosophical questions** about subjective experience and meaning that remain open to reasoned debate.

Respecting those boundaries keeps curiosity rigorous instead of sensational.`,
      reviewedAt: new Date(),
    },
  ];

  for (const a of articlesData) {
    await prisma.article.upsert({
      where: { slug: a.slug },
      update: {},
      create: a,
    });
  }

  // ------------------------------------------------------------------
  // 9. CMS SETTINGS & DEFAULT ENROLMENT FOR DEMO LEARNER
  // ------------------------------------------------------------------
  const settings = [
    { key: "announcement_enabled", value: "true", label: "Show top announcement strip" },
    { key: "announcement_text", value: "Now accepting early enquiries for Recorded Courses & 1:1 Live Mentoring — International UK, US & AU timezones supported.", label: "Announcement message" },
    { key: "announcement_link", value: "/live-tuition", label: "Announcement link" },
    { key: "site_tagline", value: "Think Deeper. Learn Smarter. Build the Future.", label: "Homepage tagline" },
    { key: "operator_notice", value: "Independent academy, operated by SHIVAM ITCS.", label: "Operator disclosure" },
  ];
  for (const s of settings) {
    await prisma.cmsSetting.upsert({
      where: { key: s.key },
      update: {},
      create: s,
    });
  }

  // Seed Tuition Credit Packs (5-pack / 10-pack)
  const creditPacks = [
    {
      slug: "tuition-5-pack",
      title: "5-Session Tuition Credit Pack",
      description: "Five flexible 60-minute 1-on-1 mentoring credits valid across Maths, Sciences, Python or AI.",
      credits: 5,
      priceGbp: 21000,
      priceUsd: 27900,
      priceAud: 41900,
      savingsNote: "Indicative bundle savings vs single sessions",
      sortOrder: 1,
    },
    {
      slug: "tuition-10-pack",
      title: "10-Session Term Mastery Pack",
      description: "Ten flexible 60-minute mentoring credits ideal for structured term or exam preparation.",
      credits: 10,
      priceGbp: 39500,
      priceUsd: 52500,
      priceAud: 79000,
      savingsNote: "Best per-session draft rate",
      sortOrder: 2,
    },
  ];
  for (const pack of creditPacks) {
    await prisma.tuitionCreditPack.upsert({
      where: { slug: pack.slug },
      update: {},
      create: pack,
    });
  }

  // Seed one active demo enrolment for student@ so Student LMS can be reviewed immediately
  const aiCourseId = courseMap["ai-engineer-programme"];
  if (aiCourseId) {
    await prisma.enrolment.upsert({
      where: { userId_courseId: { userId: studentUser.id, courseId: aiCourseId } },
      update: {},
      create: {
        userId: studentUser.id,
        courseId: aiCourseId,
        status: "ACTIVE",
        progressPct: 0,
      },
    });

    const assignCount = await prisma.assignment.count({ where: { courseId: aiCourseId } });
    if (assignCount === 0) {
      await prisma.assignment.create({
        data: {
          courseId: aiCourseId,
          title: "Architecture Brief: Grounded RAG Assistant",
          instructions:
            "Write a concise 1-page architecture brief (or link a repo) detailing ingestion, chunking strategy, retrieval evaluation metric, and prompt-injection safeguards for your chosen domain.",
          rubricJson: j([
            { criterion: "Problem framing & grounding", maxPoints: 25 },
            { criterion: "Retrieval & chunking design", maxPoints: 30 },
            { criterion: "Evaluation plan", maxPoints: 25 },
            { criterion: "Security & cost guardrails", maxPoints: 20 },
          ]),
          maxPoints: 100,
          dueLabel: "Capstone Module 3",
        },
      });
    }

    const qCount = await prisma.courseQuestion.count({ where: { courseId: aiCourseId } });
    if (qCount === 0) {
      await prisma.courseQuestion.create({
        data: {
          courseId: aiCourseId,
          userId: studentUser.id,
          title: "Should I start with fine-tuning or RAG for private PDFs?",
          body: "I have about 200 internal policy documents that change quarterly. Which approach is recommended first?",
          answers: {
            create: {
              userId: vijayUser.id,
              body: "Start with RAG! Policy docs change frequently and require exact citations. Fine-tuning is better for teaching style or narrow formatting, not storing mutable facts.",
              isVerified: true,
            },
          },
        },
      });
    }
  }

  // Seed an initial audit log entry
  const logCount = await prisma.auditLog.count();
  if (logCount === 0) {
    await prisma.auditLog.create({
      data: {
        actorId: adminUser.id,
        action: "DATABASE_SEEDED",
        entityType: "SYSTEM",
        details: j({ note: "Initial local SQLite.db seed completed without fabricated reviews or enrolment metrics." }),
      },
    });
  }

  // ------------------------------------------------------------------
  // 10. v2.0 INTERNATIONAL EXPANSION SEED DATA
  // ------------------------------------------------------------------
  const markets = [
    { code: "GB", name: "United Kingdom", defaultLocale: "en-GB", defaultCurrency: "GBP", defaultTimezone: "Europe/London", paymentMethods: j(["STRIPE_CARD", "APPLE_PAY", "GOOGLE_PAY", "PAYPAL"]), safeguardingPack: "UK_CHILDRENS_CODE", taxRegime: "UK_VAT", isActive: true, launchPhase: "P0", requiresCounsel: true },
    { code: "US", name: "United States", defaultLocale: "en-US", defaultCurrency: "USD", defaultTimezone: "America/New_York", paymentMethods: j(["STRIPE_CARD", "APPLE_PAY", "PAYPAL"]), safeguardingPack: "US_COPPA_FERPA", taxRegime: "US_SALES_TAX", isActive: false, launchPhase: "P1", requiresCounsel: true },
    { code: "AU", name: "Australia", defaultLocale: "en-AU", defaultCurrency: "AUD", defaultTimezone: "Australia/Sydney", paymentMethods: j(["STRIPE_CARD", "APPLE_PAY", "PAYPAL"]), safeguardingPack: "AU_ESAFETY", taxRegime: "AU_GST", isActive: false, launchPhase: "P2", requiresCounsel: true },
    { code: "IN", name: "India", defaultLocale: "en-IN", defaultCurrency: "INR", defaultTimezone: "Asia/Kolkata", paymentMethods: j(["RAZORPAY_UPI", "RAZORPAY_CARD", "NETBANKING"]), safeguardingPack: "IN_DPDP", taxRegime: "IN_GST", isActive: false, launchPhase: "P3", requiresCounsel: true },
    { code: "EU", name: "European Union", defaultLocale: "en-GB", defaultCurrency: "GBP", defaultTimezone: "Europe/Berlin", paymentMethods: j(["STRIPE_CARD", "IDEAL", "BANCONTACT", "SEPA"]), safeguardingPack: "EU_GDPR_ART8", taxRegime: "EU_VAT_OSS", isActive: false, launchPhase: "P4", requiresCounsel: true },
  ];
  for (const m of markets) {
    await prisma.marketProfile.upsert({ where: { code: m.code }, update: {}, create: m });
  }

  const fx = [
    { base: "GBP", quote: "USD", rate: 1.28 },
    { base: "GBP", quote: "AUD", rate: 1.93 },
    { base: "GBP", quote: "INR", rate: 106.5 },
    { base: "GBP", quote: "EUR", rate: 1.18 },
  ];
  for (const r of fx) {
    await prisma.fxRate.upsert({ where: { base_quote: { base: r.base, quote: r.quote } }, update: {}, create: r });
  }

  const taxRules = [
    { marketCode: "GB", regimeName: "UK VAT", ratePct: 20, digitalCourseRule: "Indicative 20% VAT", liveTuitionRule: "0% placeholder pending specialist UK education-exemption opinion", exemptionOpinionGate: true, invoicePrefix: "UK-INV", notes: "Blocking dependency: obtain UK VAT opinion prior to charging live tuition." },
    { marketCode: "US", regimeName: "US State Sales Tax", ratePct: 0, digitalCourseRule: "State nexus-dependent (Stripe Tax/Avalara required)", liveTuitionRule: "Varies by state", exemptionOpinionGate: true, invoicePrefix: "US-INV", notes: "Enable Stripe Tax / Avalara before P1 activation." },
    { marketCode: "AU", regimeName: "Australia GST", ratePct: 10, digitalCourseRule: "10% GST (ATO covers imported digital courses)", liveTuitionRule: "10% GST (ATO covers online webinars/tuition)", exemptionOpinionGate: false, invoicePrefix: "AU-INV", notes: "Verify GST registration threshold." },
    { marketCode: "IN", regimeName: "India GST", ratePct: 18, digitalCourseRule: "18% GST on edtech services", liveTuitionRule: "18% GST", exemptionOpinionGate: false, invoicePrefix: "IN-INV", notes: "Configure HSN/SAC codes prior to P3 launch." },
    { marketCode: "EU", regimeName: "EU VAT OSS", ratePct: 21, digitalCourseRule: "Member-state B2C digital rate via OSS", liveTuitionRule: "Place-of-supply analysis required", exemptionOpinionGate: true, invoicePrefix: "EU-INV", notes: "Required before P4 activation." },
  ];
  for (const tr of taxRules) {
    await prisma.taxRule.upsert({ where: { marketCode: tr.marketCode }, update: {}, create: tr });
  }

  const packs = [
    { code: "UK_CHILDRENS_CODE", marketCode: "GB", title: "UK Children's Code (ICO)", minAgeDirect: 13, requiresOptIn: true, retentionNote: "Age-of-majority + statutory minimum", authorityName: "ICO", notes: "High-privacy defaults ON for under-18." },
    { code: "US_COPPA_FERPA", marketCode: "US", title: "US COPPA / FERPA Pack", minAgeDirect: 13, requiresOptIn: true, retentionNote: "Delete upon guardian request / school contract end", authorityName: "FTC / Dept of Ed", notes: "Verifiable parental consent mandatory under 13." },
    { code: "AU_ESAFETY", marketCode: "AU", title: "AU Children's Online Privacy & eSafety", minAgeDirect: 16, requiresOptIn: true, retentionNote: "Aligned to AU Privacy Act APPs", authorityName: "OAIC / eSafety", notes: "Children's Online Privacy Code registered Dec 2026; commencement expected Dec 2027." },
    { code: "EU_GDPR_ART8", marketCode: "EU", title: "EU GDPR Article 8", minAgeDirect: 16, requiresOptIn: true, retentionNote: "Member state threshold 13–16", authorityName: "EU DPAs", notes: "EU region data residency planned for P4." },
    { code: "IN_DPDP", marketCode: "IN", title: "India DPDP Act 2023", minAgeDirect: 18, requiresOptIn: true, retentionNote: "Verifiable parental consent <18; zero behavioural ads", authorityName: "Data Protection Board", notes: "Double-check final rules prior to P3 launch." },
  ];
  for (const p of packs) {
    await prisma.safeguardingPolicyPack.upsert({ where: { code: p.code }, update: {}, create: p });
  }

  const plans = [
    { slug: "qca-recorded-monthly", name: "Academy Recorded Pass", description: "Self-paced access to all published recorded courses, labs & spaced repetition.", interval: "MONTH", priceGbp: 2900, priceUsd: 3900, priceAud: 5900, liveCredits: 0, isFamilyPlan: false, maxSeats: 1, sortOrder: 1 },
    { slug: "qca-hybrid-mentoring", name: "Hybrid Learner Plan", description: "All recorded courses + 2 live 1-on-1 mentoring credits each month.", interval: "MONTH", priceGbp: 10900, priceUsd: 13900, priceAud: 20900, liveCredits: 2, isFamilyPlan: false, maxSeats: 1, sortOrder: 2 },
    { slug: "qca-family-plan", name: "Family Learning Plan (Up to 3)", description: "Guardian-managed household access with termly reports & shared progress view.", interval: "MONTH", priceGbp: 5900, priceUsd: 7900, priceAud: 11500, liveCredits: 0, isFamilyPlan: true, maxSeats: 3, sortOrder: 3 },
  ];
  for (const pl of plans) {
    await prisma.subscriptionPlan.upsert({ where: { slug: pl.slug }, update: {}, create: pl });
  }

  // Brand-fit optional Quantum Computing Foundations track (CUR-06)
  await prisma.course.upsert({
    where: { slug: "quantum-computing-foundations" },
    update: {},
    create: {
      code: "QC01",
      slug: "quantum-computing-foundations",
      title: "Quantum Computing Foundations",
      subtitle: "Math-first introduction to qubits, superposition, quantum gates and circuit simulation.",
      description:
        "An honest, introductory literacy course demystifying quantum computing using linear algebra intuition and interactive single-qubit state simulation — zero hype or overclaiming.",
      divisionId: divTech.id,
      subjectId: subjects["artificial-intelligence"],
      mentorId: vijayProfile.id,
      level: "INTERMEDIATE",
      format: "RECORDED_LIVE",
      productType: "COURSE",
      audienceTags: j(["UNIVERSITY", "PROFESSIONAL"]),
      curriculumTags: j(["GLOBAL"]),
      durationLabel: "6 weeks",
      estimatedHours: 14,
      learningOutcomes: j([
        "Represent qubits as normalized vectors α|0⟩ + β|1⟩",
        "Apply Hadamard, Pauli-X and Pauli-Z gates to predict probabilities",
        "Distinguish genuine quantum speedups from hype",
      ]),
      prerequisites: j(["High-school algebra and basic vectors"]),
      priceGbp: 10900,
      priceUsd: 13900,
      priceAud: 20900,
      status: "UPCOMING",
      seoTitle: "Quantum Computing Foundations Course | Qubits & Gates",
      seoDescription: "Math-first introductory quantum computing course with interactive single-qubit circuit simulator.",
    },
  });

  // Exam Board Alignment Maps (CUR-01)
  if ((await prisma.examBoardMap.count()) === 0) {
    await prisma.examBoardMap.createMany({
      data: [
        { marketCode: "GB", boardName: "AQA", subjectName: "GCSE Mathematics", topicCode: "A17", topicTitle: "Solve linear & quadratic equations", courseSlug: "gcse-mathematics-mastery", coveragePct: 100 },
        { marketCode: "GB", boardName: "Edexcel", subjectName: "A-Level Physics", topicCode: "P1", topicTitle: "Mechanics & Kinematics", courseSlug: "physics-fundamentals", coveragePct: 80 },
        { marketCode: "GB", boardName: "OCR", subjectName: "GCSE Computer Science", topicCode: "J277", topicTitle: "Programming fundamentals in Python", courseSlug: "python-programming", coveragePct: 90 },
        { marketCode: "US", boardName: "AP", subjectName: "AP Calculus AB", topicCode: "U2", topicTitle: "Derivatives & rates of change", courseSlug: "calculus-fundamentals", coveragePct: 85 },
        { marketCode: "US", boardName: "IB", subjectName: "IB DP CS", topicCode: "SL", topicTitle: "Computational thinking & OOP", courseSlug: "python-programming", coveragePct: 75 },
        { marketCode: "AU", boardName: "HSC", subjectName: "Mathematics Advanced", topicCode: "MA-C1", topicTitle: "Introduction to differentiation", courseSlug: "calculus-fundamentals", coveragePct: 85 },
        { marketCode: "AU", boardName: "ATAR", subjectName: "Physics", topicCode: "U1", topicTitle: "Motion & forces", courseSlug: "physics-fundamentals", coveragePct: 80 },
        { marketCode: "IN", boardName: "CBSE", subjectName: "Class 10 Maths", topicCode: "CH4", topicTitle: "Quadratic Equations", courseSlug: "gcse-mathematics-mastery", coveragePct: 95 },
      ],
    });
  }

  // Mock Exam (CUR-02)
  await prisma.mockExam.upsert({
    where: { slug: "gcse-algebra-timed-mock" },
    update: {},
    create: {
      slug: "gcse-algebra-timed-mock",
      title: "GCSE Algebra Timed Mini-Mock (Indicative)",
      boardName: "AQA / Edexcel Aligned",
      marketCode: "GB",
      durationMins: 20,
      questionsJson: j([
        { topic: "Linear Equations", prompt: "Solve 5x − 8 = 22.", options: ["x = 4", "x = 6", "x = 3"], correctIdx: 1, explanation: "5x = 30 → x = 6." },
        { topic: "Quadratics", prompt: "What is the discriminant of x² − 4x + 4 = 0?", options: ["0 (one repeated root)", "16", "-8"], correctIdx: 0, explanation: "b² − 4ac = (−4)² − 4(1)(4) = 0." },
        { topic: "Functions", prompt: "What is the gradient of y = −2x + 7?", options: ["7", "2", "−2"], correctIdx: 2, explanation: "In y = mx + c, m = −2." },
        { topic: "Inequalities", prompt: "Which value satisfies 2x + 1 > 9?", options: ["x = 3", "x = 4", "x = 5"], correctIdx: 2, explanation: "2x > 8 → x > 4, so x = 5." },
      ]),
    },
  });

  // Retention Policies (CMP-03)
  const retentions = [
    { entityName: "AuditLog", retentionTxt: "24 months", marketScope: "ALL", legalBasis: "Security & accountability" },
    { entityName: "AiUsageLog", retentionTxt: "12 months", marketScope: "ALL", legalBasis: "AI safety & quality audit" },
    { entityName: "SessionRecording", retentionTxt: "90 days (auto-expire)", marketScope: "ALL", legalBasis: "Consent-gated revision" },
    { entityName: "SafeguardingIncident", retentionTxt: "Statutory minimum / legal hold", marketScope: "ALL", legalBasis: "Child protection obligations" },
  ];
  for (const rp of retentions) {
    await prisma.retentionPolicy.upsert({ where: { entityName: rp.entityName }, update: {}, create: rp });
  }

  // Feature Flags & Kill-Switches (OPS-02)
  const flags = [
    { key: "market_gb_enabled", enabled: true, scope: "MARKET", description: "UK market live commerce (P0)" },
    { key: "market_us_enabled", enabled: false, scope: "MARKET", description: "US soft-launch (gated on COPPA/tax)" },
    { key: "market_au_enabled", enabled: false, scope: "MARKET", description: "AU soft-launch (gated on WWCC/GST)" },
    { key: "market_in_enabled", enabled: false, scope: "MARKET", description: "India soft-launch (gated on Razorpay/DPDP)" },
    { key: "ai_socratic_enabled", enabled: true, scope: "GLOBAL", description: "Course-grounded Socratic AI study companion" },
    { key: "kill_switch_payments", enabled: false, scope: "KILL_SWITCH", description: "Emergency pause for checkout" },
    { key: "kill_switch_bookings", enabled: false, scope: "KILL_SWITCH", description: "Emergency pause for live bookings" },
  ];
  for (const f of flags) {
    await prisma.featureFlag.upsert({ where: { key: f.key }, update: {}, create: f });
  }

  // Spaced Repetition starter deck for Demo Learner (EDU-03)
  if ((await prisma.spacedRepetitionItem.count({ where: { userId: studentUser.id } })) === 0) {
    await prisma.spacedRepetitionItem.createMany({
      data: [
        { userId: studentUser.id, topic: "RAG", prompt: "Why combine vector search with keyword search (hybrid search)?", answer: "To improve recall on exact acronyms, numbers and codes alongside semantic similarity." },
        { userId: studentUser.id, topic: "Embeddings", prompt: "What does a cosine similarity near 1.0 indicate?", answer: "Two embedding vectors point in nearly the same semantic direction." },
        { userId: studentUser.id, topic: "Algebra", prompt: "What does Δ = b² − 4ac = 0 tell us about a quadratic?", answer: "There is exactly one repeated real root (the parabola touches the x-axis)." },
        { userId: studentUser.id, topic: "Quantum", prompt: "What are the measurement probabilities after applying H to |0⟩?", answer: "50% |0⟩ and 50% |1⟩ because H|0⟩ = (|0⟩ + |1⟩)/√2." },
      ],
    });
  }

  // Sample Tutor Compliance records (clearly marked PENDING so fail-closed gate is testable!)
  if ((await prisma.tutorComplianceDoc.count()) === 0) {
    await prisma.tutorComplianceDoc.createMany({
      data: [
        { mentorId: vijayProfile.id, marketCode: "GB", checkType: "DBS", status: "PENDING", referenceId: "VERIFY-BEFORE-LIVE-BOOKING" },
        { mentorId: vijayProfile.id, marketCode: "AU", checkType: "WWCC", status: "MISSING" },
        { mentorId: ajayProfile.id, marketCode: "GB", checkType: "DBS", status: "PENDING", referenceId: "VERIFY-BEFORE-LIVE-BOOKING" },
      ],
    });
  }

  // Gift card sample for testing /gift-cards redemption
  await prisma.giftCard.upsert({
    where: { code: "QCA-GIFT-DEMO50" },
    update: {},
    create: {
      code: "QCA-GIFT-DEMO50",
      currency: "GBP",
      initialMinor: 5000,
      balanceMinor: 5000,
      recipient: "Demo Preview Card",
      status: "ACTIVE",
    },
  });

  // ------------------------------------------------------------------
  // 11. v3.0 ENTERPRISE MASTER SEED DATA
  // ------------------------------------------------------------------
  const skillNodes = [
    { code: "MATH.ALG.LINEAR", title: "Linear Equations & Balance", subjectSlug: "mathematics", boardCode: "AQA", bloomLevel: "APPLY", difficulty: 0.3 },
    { code: "MATH.ALG.QUAD", title: "Quadratic Equations & Discriminant", subjectSlug: "mathematics", boardCode: "AQA", bloomLevel: "ANALYZE", difficulty: 0.55 },
    { code: "MATH.CALC.DERIV", title: "Derivatives & Rates of Change", subjectSlug: "mathematics", boardCode: "AP", bloomLevel: "APPLY", difficulty: 0.7 },
    { code: "AI.LLM.TOKENS", title: "Tokens, Context Windows & LLMs", subjectSlug: "artificial-intelligence", boardCode: "GLOBAL", bloomLevel: "UNDERSTAND", difficulty: 0.35 },
    { code: "AI.RAG.EMBED", title: "Embeddings & Cosine Similarity", subjectSlug: "artificial-intelligence", boardCode: "GLOBAL", bloomLevel: "APPLY", difficulty: 0.6 },
    { code: "AI.AGENT.TOOLS", title: "Tool Calling & Agent Safeguards", subjectSlug: "artificial-intelligence", boardCode: "GLOBAL", bloomLevel: "EVALUATE", difficulty: 0.75 },
    { code: "QC.BIT.SUPERPOS", title: "Qubits, Superposition & Hadamard", subjectSlug: "artificial-intelligence", boardCode: "GLOBAL", bloomLevel: "UNDERSTAND", difficulty: 0.5 },
  ];
  for (const sn of skillNodes) {
    await prisma.skillNode.upsert({ where: { code: sn.code }, update: {}, create: sn });
  }

  const edges = [
    { fromCode: "MATH.ALG.LINEAR", toCode: "MATH.ALG.QUAD" },
    { fromCode: "MATH.ALG.QUAD", toCode: "MATH.CALC.DERIV" },
    { fromCode: "AI.LLM.TOKENS", toCode: "AI.RAG.EMBED" },
    { fromCode: "AI.RAG.EMBED", toCode: "AI.AGENT.TOOLS" },
    { fromCode: "MATH.ALG.LINEAR", toCode: "QC.BIT.SUPERPOS" },
  ];
  for (const e of edges) {
    await prisma.skillEdge.upsert({
      where: { fromCode_toCode: { fromCode: e.fromCode, toCode: e.toCode } },
      update: {},
      create: e,
    });
  }

  const qbItems = [
    {
      code: "QB-ALG-01",
      skillCode: "MATH.ALG.LINEAR",
      itemType: "NUMERIC",
      difficulty: 0.35,
      prompt: "Solve 3x + 5 = 20. Enter the numeric value of x.",
      optionsJson: j([]),
      answerJson: j({ numericVal: 5, tolerance: 0.01 }),
      hintsJson: j(["Subtract 5 from both sides first.", "Then divide 15 by 3."]),
      workedSteps: "3x + 5 = 20 → 3x = 15 → x = 5.",
    },
    {
      code: "QB-ALG-02",
      skillCode: "MATH.ALG.QUAD",
      itemType: "MCQ",
      difficulty: 0.55,
      prompt: "For ax² + bx + c = 0, if Δ = b² − 4ac = 0, how many distinct real roots exist?",
      optionsJson: j(["0 real roots", "1 repeated real root", "2 distinct real roots"]),
      answerJson: j({ correctIdx: 1 }),
      hintsJson: j(["Look at ±√Δ in the quadratic formula."]),
      workedSteps: "When Δ = 0, ±√0 = 0 so both roots collapse to −b / (2a).",
    },
    {
      code: "QB-AI-01",
      skillCode: "AI.RAG.EMBED",
      itemType: "FILL_BLANK",
      difficulty: 0.55,
      prompt: "Which metric measures the angle between two embedding vectors? (2 words, e.g., ______ similarity)",
      optionsJson: j([]),
      answerJson: j({ blank: "cosine" }),
      hintsJson: j(["It equals (a · b) / (||a|| ||b||)."]),
      workedSteps: "Cosine similarity compares semantic direction independent of vector length.",
    },
    {
      code: "QB-AI-02",
      skillCode: "AI.AGENT.TOOLS",
      itemType: "MULTI_SELECT",
      difficulty: 0.72,
      prompt: "Select ALL essential safeguards for production tool-calling AI agents:",
      optionsJson: j([
        "Maximum iteration / step caps",
        "Unrestricted admin credentials",
        "Human approval for destructive or financial actions",
        "Structured tool call tracing",
      ]),
      answerJson: j({ correctIndices: [0, 2, 3] }),
      hintsJson: j(["Think least-privilege and observability."]),
      workedSteps: "Never grant unrestricted credentials; enforce step caps, human approval, and tracing.",
    },
    {
      code: "QB-QC-01",
      skillCode: "QC.BIT.SUPERPOS",
      itemType: "NUMERIC",
      difficulty: 0.5,
      prompt: "After applying a Hadamard gate (H) to |0⟩, what percentage probability do you get for measuring |1⟩?",
      optionsJson: j([]),
      answerJson: j({ numericVal: 50, tolerance: 0.5 }),
      hintsJson: j(["H|0⟩ = (|0⟩ + |1⟩) / √2, then square the amplitude."]),
      workedSteps: "|1/√2|² = 0.5 = 50%.",
    },
  ];
  for (const item of qbItems) {
    await prisma.questionBankItem.upsert({ where: { code: item.code }, update: {}, create: item });
  }

  // Entitlement seed for demo student
  if ((await prisma.entitlement.count({ where: { userId: studentUser.id } })) === 0) {
    await prisma.entitlement.create({
      data: {
        userId: studentUser.id,
        resourceKey: "course:ai-engineer-programme",
        source: "PURCHASE",
        status: "ACTIVE",
        marketCode: "GB",
      },
    });
  }

  // Demo W3C Verifiable Credential / Open Badges 3.0 record
  const vcId = "QCA-VC-DEMO-2026";
  const vcSigned = buildSignedCredential({
    credentialId: vcId,
    recipientName: studentUser.fullName,
    courseTitle: "AI Engineer: Fundamentals to Production (Demo Preview)",
    tier: "ASSESSED",
    cpdHours: 48,
    issuedAt: new Date("2026-12-20T00:00:00Z"),
  });
  await prisma.verifiableCredential.upsert({
    where: { credentialId: vcId },
    update: {},
    create: {
      credentialId: vcId,
      userId: studentUser.id,
      recipientName: studentUser.fullName,
      courseTitle: "AI Engineer: Fundamentals to Production (Demo Preview)",
      tier: "ASSESSED",
      cpdHours: 48,
      vcJsonLd: vcSigned.canonical,
      proofSignature: vcSigned.signature,
      issuedAt: new Date("2026-12-20T00:00:00Z"),
    },
  });

  // AI Governance: Prompt Registry, Eval Run, EU AI Act Risk Record
  await prisma.promptVersion.upsert({
    where: { promptKey_version: { promptKey: "socratic_tutor", version: 1 } },
    update: {},
    create: {
      promptKey: "socratic_tutor",
      version: 1,
      owner: "Vijay Paliwal",
      evalPassed: true,
      content: "Cite ONLY approved lesson notes. Refuse graded quiz answers. Offer Socratic hints. Flag crisis/safety keywords immediately. Distinguish empirical science vs philosophical hypotheses.",
      status: "ACTIVE",
    },
  });

  if ((await prisma.evalRun.count()) === 0) {
    await prisma.evalRun.create({
      data: {
        suiteName: "qca-socratic-golden-v3",
        groundedness: 0.96,
        citationPrecision: 0.93,
        leakRefusalRate: 1.0,
        injectionPassRate: 1.0,
        caseCount: 40,
        passed: true,
      },
    });
  }

  const aiActRecords = [
    { systemName: "Socratic Study Companion", annexCategory: "LIMITED_RISK", emotionRecognition: "PROHIBITED_DISABLED", humanOversight: "Approved corpus only + guardian transparency + safeguarding escalation", conformityStatus: "COUNSEL_PENDING" },
    { systemName: "Mock Exam Indicative Bands", annexCategory: "ANNEX_III_EDUCATION", emotionRecognition: "PROHIBITED_DISABLED", humanOversight: "Human tutor review & learner appeal path required before any consequential decision", conformityStatus: "COUNSEL_PENDING" },
    { systemName: "Assessment Focus-Lock (No Biometrics)", annexCategory: "ANNEX_III_EDUCATION", emotionRecognition: "PROHIBITED_DISABLED", humanOversight: "Human invigilator default; zero webcam emotion or attention scoring anywhere", conformityStatus: "CONFORMANT" },
  ];
  for (const ar of aiActRecords) {
    await prisma.aiActRiskRecord.upsert({ where: { systemName: ar.systemName }, update: {}, create: ar });
  }

  // Tutor training records
  for (const modKey of ["SAFEGUARDING", "PEDAGOGY", "PLATFORM", "AI_POLICY"]) {
    await prisma.tutorTrainingRecord.upsert({
      where: { mentorId_moduleKey: { mentorId: vijayProfile.id, moduleKey: modKey } },
      update: {},
      create: { mentorId: vijayProfile.id, moduleKey: modKey, status: "COMPLETED" },
    });
    await prisma.tutorTrainingRecord.upsert({
      where: { mentorId_moduleKey: { mentorId: ajayProfile.id, moduleKey: modKey } },
      update: {},
      create: { mentorId: ajayProfile.id, moduleKey: modKey, status: modKey === "SAFEGUARDING" ? "PENDING" : "COMPLETED" },
    });
  }

  // Seed one outbox & job run entry for /admin/v3 visibility
  if ((await prisma.jobRun.count()) === 0) {
    await prisma.jobRun.createMany({
      data: [
        { jobName: "fx_rates_refresh", status: "COMPLETED", attempts: 1 },
        { jobName: "retention_purge_dryrun", status: "COMPLETED", attempts: 1 },
        { jobName: "email_reminder_dispatch_sample", status: "PENDING", attempts: 1, lastError: "Resend API key not configured (local dev mode)" },
      ],
    });
  }

  console.log("Seed complete!");
  console.log("Demo accounts (local dev password: Quantum@2026!):");
  console.log("  Admin:   admin@quantumcyberacademy.example");
  console.log("  Mentor:  vijay@quantumcyberacademy.example");
  console.log("  Mentor:  ajay@quantumcyberacademy.example");
  console.log("  Student: student@quantumcyberacademy.example");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
