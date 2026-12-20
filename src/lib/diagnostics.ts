export interface DiagnosticQuestion {
  id: string;
  topic: string;
  prompt: string;
  options: string[];
  correctIdx: number;
  explanation: string;
}

export interface DiagnosticTrack {
  id: "AI" | "PROGRAMMING" | "MATHEMATICS" | "PHYSICS" | "CHEMISTRY";
  title: string;
  subtitle: string;
  recommendedSlugs: string[];
  questions: DiagnosticQuestion[];
}

export const DIAGNOSTIC_TRACKS: DiagnosticTrack[] = [
  {
    id: "AI",
    title: "AI & Generative AI",
    subtitle: "LLMs, embeddings, RAG & responsible AI engineering.",
    recommendedSlugs: ["artificial-intelligence-fundamentals", "generative-ai-large-language-models", "ai-engineer-programme"],
    questions: [
      {
        id: "ai-1",
        topic: "Foundations",
        prompt: "What fundamentally distinguishes a Large Language Model (LLM) from a traditional search engine?",
        options: [
          "An LLM predicts the next token from learned probability patterns instead of only retrieving indexed pages",
          "An LLM stores a verified copy of the entire live internet inside a SQL table",
          "An LLM can never produce factually incorrect sentences",
        ],
        correctIdx: 0,
        explanation: "LLMs generate text token-by-token based on learned parameters; they can hallucinate unless grounded with retrieval.",
      },
      {
        id: "ai-2",
        topic: "RAG",
        prompt: "Why do engineers pair LLMs with Retrieval-Augmented Generation (RAG)?",
        options: [
          "To permanently rewrite the model's weights on every query",
          "To supply up-to-date, verifiable source context so answers stay grounded",
          "To turn Python code into C++",
        ],
        correctIdx: 1,
        explanation: "RAG fetches relevant document chunks at query time and includes them in the prompt with citations.",
      },
      {
        id: "ai-3",
        topic: "Agents",
        prompt: "What is the safest default when designing an AI workflow that uses tools?",
        options: [
          "Give the agent unrestricted admin credentials with no step limit",
          "Start with the simplest deterministic workflow and enforce least privilege + iteration caps",
          "Disable logging to save memory",
        ],
        correctIdx: 1,
        explanation: "Reliability and safety come from deterministic structure, least privilege, tracing and human approval for high-impact actions.",
      },
      {
        id: "ai-4",
        topic: "Evaluation",
        prompt: "What should you build before tuning chunk sizes or prompts in a RAG system?",
        options: [
          "A golden test set of representative questions with expected sources/answers",
          "A louder marketing homepage",
          "A mobile app icon",
        ],
        correctIdx: 0,
        explanation: "Without a repeatable evaluation set you cannot measure whether a change improved retrieval or degraded faithfulness.",
      },
    ],
  },
  {
    id: "PROGRAMMING",
    title: "Programming & Software",
    subtitle: "Python logic, data structures, APIs & clean engineering.",
    recommendedSlugs: ["python-programming", "csharp-dotnet-application-development", "full-stack-software-developer"],
    questions: [
      {
        id: "pr-1",
        topic: "Data Structures",
        prompt: "Which structure is ideal when you repeatedly look up user records by a unique email key?",
        options: ["Unsorted list scanned every time", "Hash map / dictionary", "Queue"],
        correctIdx: 1,
        explanation: "A dictionary / hash map gives average O(1) lookup by key instead of O(n) linear scanning.",
      },
      {
        id: "pr-2",
        topic: "APIs",
        prompt: "Which HTTP status code indicates a request succeeded and created a new resource?",
        options: ["201 Created", "404 Not Found", "500 Internal Server Error"],
        correctIdx: 0,
        explanation: "201 signals successful resource creation (e.g., after a POST endpoint inserts a record).",
      },
      {
        id: "pr-3",
        topic: "Security",
        prompt: "How should user passwords be stored in a production database?",
        options: [
          "Plain text inside a private column",
          "Encrypted with a reversible hard-coded key",
          "One-way salted password hash (e.g., bcrypt / Argon2)",
        ],
        correctIdx: 2,
        explanation: "Salted slow password hashes protect users even if a database backup leaks.",
      },
      {
        id: "pr-4",
        topic: "Clean Code",
        prompt: "Why do experienced engineers break long scripts into small, named functions?",
        options: [
          "To make files longer",
          "To improve readability, reuse and independent unit testing",
          "Because computers refuse to run scripts over 50 lines",
        ],
        correctIdx: 1,
        explanation: "Small single-responsibility functions are much easier to reason about, debug and verify.",
      },
    ],
  },
  {
    id: "MATHEMATICS",
    title: "Mathematics",
    subtitle: "Algebra intuition, functions, geometry & calculus readiness.",
    recommendedSlugs: ["gcse-mathematics-mastery", "calculus-fundamentals", "science-maths-foundations-programme"],
    questions: [
      {
        id: "ma-1",
        topic: "Algebra",
        prompt: "If 4x − 7 = 17, what is the value of x?",
        options: ["x = 4", "x = 6", "x = 10"],
        correctIdx: 1,
        explanation: "Add 7 to both sides → 4x = 24 → divide by 4 → x = 6.",
      },
      {
        id: "ma-2",
        topic: "Functions",
        prompt: "For a straight line y = 3x − 2, what does the number 3 represent?",
        options: ["The y-intercept", "The gradient (slope / rate of change)", "The x-intercept"],
        correctIdx: 1,
        explanation: "In y = mx + c, m is the gradient: y increases by 3 whenever x increases by 1.",
      },
      {
        id: "ma-3",
        topic: "Quadratics",
        prompt: "How many real roots does a quadratic have if its discriminant b² − 4ac is negative?",
        options: ["0 real roots", "1 real root", "2 distinct real roots"],
        correctIdx: 0,
        explanation: "A negative discriminant means the square root is not real, so the parabola never crosses the x-axis.",
      },
      {
        id: "ma-4",
        topic: "Calculus Intuition",
        prompt: "Conceptually, what does the derivative f′(x) measure at a point?",
        options: [
          "The total area under the curve",
          "The instantaneous rate of change (slope of the tangent line)",
          "The maximum possible x value",
        ],
        correctIdx: 1,
        explanation: "Derivatives capture instantaneous slope; integrals capture accumulation/area.",
      },
    ],
  },
  {
    id: "PHYSICS",
    title: "Physics",
    subtitle: "Motion, forces, energy conservation & electrical circuits.",
    recommendedSlugs: ["physics-fundamentals", "science-maths-foundations-programme", "introduction-to-quantum-physics"],
    questions: [
      {
        id: "ph-1",
        topic: "Kinematics",
        prompt: "On a velocity–time graph, what does the area beneath the line represent?",
        options: ["Acceleration", "Displacement (distance travelled)", "Mass"],
        correctIdx: 1,
        explanation: "Velocity × time gives displacement; the gradient gives acceleration.",
      },
      {
        id: "ph-2",
        topic: "Forces",
        prompt: "If the net (resultant) force on a moving object becomes zero, what happens?",
        options: [
          "It stops instantly",
          "It continues at constant velocity (Newton's 1st law)",
          "It accelerates forever",
        ],
        correctIdx: 1,
        explanation: "Zero resultant force means zero acceleration, so speed and direction stay constant.",
      },
      {
        id: "ph-3",
        topic: "Circuits",
        prompt: "Using Ohm's law (V = I·R), if voltage is 12 V and resistance is 4 Ω, what is the current?",
        options: ["3 A", "8 A", "48 A"],
        correctIdx: 0,
        explanation: "I = V / R = 12 / 4 = 3 A.",
      },
    ],
  },
  {
    id: "CHEMISTRY",
    title: "Chemistry",
    subtitle: "Atomic structure, periodic trends, bonding & reactions.",
    recommendedSlugs: ["chemistry-foundations", "science-maths-foundations-programme", "organic-chemistry-essentials"],
    questions: [
      {
        id: "ch-1",
        topic: "Atomic Structure",
        prompt: "Which subatomic particle defines which chemical element an atom belongs to?",
        options: ["Protons (atomic number)", "Neutrons", "Valence shells only"],
        correctIdx: 0,
        explanation: "Every atom of an element has the same proton count; differing neutrons create isotopes.",
      },
      {
        id: "ch-2",
        topic: "Bonding",
        prompt: "What happens between two non-metal atoms forming a covalent bond?",
        options: [
          "One atom permanently destroys the other",
          "They share one or more pairs of electrons",
          "Only protons are transferred",
        ],
        correctIdx: 1,
        explanation: "Covalent bonds form through shared electron pairs between non-metal atoms.",
      },
      {
        id: "ch-3",
        topic: "Conservation",
        prompt: "Why must chemical equations be balanced?",
        options: [
          "Because atoms are neither created nor destroyed in chemical reactions",
          "To make reactions happen faster",
          "To increase temperature",
        ],
        correctIdx: 0,
        explanation: "Balancing enforces the law of conservation of mass: equal atom counts on both sides.",
      },
    ],
  },
];
