export type Project = {
  id: string; title: string; category: string; summary: string;
  contribution: string; outcome: string; stack: string[];
  source?: string; demo?: string;
};

export const projects: Project[] = [
  {
    id: 'apie', title: 'Adaptive Personal Intelligence Engine', category: 'Desktop AI / Systems',
    summary: 'A local Windows assistant designed to turn routines into multi-step tasks, such as gathering project notes for a meeting brief.',
    contribution: 'Built a FastAPI service with Pydantic validation and SQLite storage for memories and action logs. Defined six tool capabilities and a Python approval policy for high-risk actions.',
    outcome: '221 automated regression tests, Windows CI, and an NSIS installer.',
    stack: ['Python', 'FastAPI', 'Pydantic', 'SQLite', 'Uvicorn'],
  },
  {
    id: 'village-health', title: 'AI Village Health Companion', category: 'Voice AI / Health',
    summary: 'A multilingual voice companion designed for low-resource settings.',
    contribution: 'Routed speech input through a symptom classifier with a local LLaMA3 fallback, and built follow-up flows with user profiles and English, Hindi, and Kannada speech output.',
    outcome: 'Packaged for edge deployment with offline model inference.',
    stack: ['Python', 'Ollama', 'LLaMA3', 'Streamlit', 'gTTS', 'Scikit-learn'],
    source: 'https://github.com/VishwaMohan7/AI-village-health-companion',
  },
  {
    id: 'document-intelligence', title: 'AI Document Intelligence', category: 'RAG / Document AI',
    summary: 'A document research system for grounded answers and comparison across sources.',
    contribution: 'Designed LangChain workflows for query analysis, multi-document comparison, citations, and web-assisted retrieval. Used FAISS embeddings to ground responses in source documents.',
    outcome: 'Containerized the retrieval pipeline with Docker for portable deployment.',
    stack: ['Python', 'LangChain', 'FAISS', 'OpenAI', 'Docker'],
    source: 'https://github.com/preetham-hs-2005/RAG-ChatBot',
  },
  {
    id: 'audio-denoiser', title: 'Audio Denoiser', category: 'Deep Learning / Audio',
    summary: 'Speech enhancement through a spectrogram-based neural network.',
    contribution: 'Trained a roughly 7.8M-parameter 1D U-Net on 11,572 noisy and clean audio pairs. Built a lazy-loading dataset pipeline and a Flask API for denoised downloads.',
    outcome: 'Served audio reconstruction through Griffin-Lim phase recovery.',
    stack: ['Python', 'PyTorch', 'TensorFlow', 'Flask', 'NumPy'],
    source: 'https://github.com/VishwaMohan7/audio-denoiser',
  },
  {
    id: 'gaze-estimation', title: 'Real-Time Gaze Estimation', category: 'Computer Vision / Interaction',
    summary: 'A gaze-to-cursor system calibrated for individual users.',
    contribution: 'Architected a seven-module pipeline with quadratic calibration, MediaPipe head-pose compensation, and adaptive blink detection based on each user’s EAR baseline.',
    outcome: 'Stable, low-latency cursor control with fewer false blink detections than fixed thresholds.',
    stack: ['Python', 'OpenCV', 'MediaPipe', 'NumPy'],
    source: 'https://github.com/preetham-hs-2005/Implementation-of-a-Real-Time-Gaze-Estimation-System',
  },
  {
    id: 'f1-prediction', title: 'F1 Prediction League', category: 'Product / Analytics',
    summary: 'A Formula 1 prediction league with race analysis and leaderboard flows.',
    contribution: 'Built prediction workflows and a telemetry-inspired interface for exploring race outcomes and driver performance.',
    outcome: 'A live product that brings predictions and league participation together.',
    stack: ['React', 'Node.js', 'Python', 'Machine Learning'],
    source: 'https://github.com/preetham-hs-2005/f1-predict', demo: 'https://f1predict.dev',
  },
  {
    id: 'mental-wellness', title: 'Mental Wellness Platform', category: 'Full Stack / Health',
    summary: 'A MERN application connecting patients with mental health professionals.',
    contribution: 'Built therapist search, appointment scheduling, role-based dashboards, REST APIs, and JWT authentication.',
    outcome: 'A patient and therapist workflow in one web platform.',
    stack: ['MongoDB', 'Express', 'React', 'Node.js', 'JWT'],
    source: 'https://github.com/preetham-hs-2005/Mental-Wellness-Healthcare',
  },
  {
    id: 'thermal-rgb', title: 'RGB–Thermal Wound Segmentation', category: 'Research / Computer Vision',
    summary: 'Given a wound photograph and a thermal image from the same capture, the model outlines the wound in the photograph.',
    contribution: 'Trained on WoundsDB with separate frozen DINOv2 encoders, cross-attention, and a learned gate. The thermal image supplies visual context. Pixel-level alignment remains future work. Built a desktop viewer to compare predicted and annotated outlines.',
    outcome: 'Across 26 scenes from seven held-out patients, mean patient Dice was 0.518 with RGB and thermal inputs and 0.536 with RGB alone.',
    stack: ['Python', 'PyTorch', 'DINOv2', 'Cross-attention', 'Image Segmentation'],
    source: 'https://github.com/preetham-hs-2005/RGB-Thermal-Physiology-Detection',
  },
];

export const experience = [
  {
    role: 'Internal Deployed Engineer Intern', company: 'Subhanu Technologies', date: 'Jul 2026 — Present', place: 'Bengaluru',
    description: 'Led the ASV ERP migration from Firestore to FastAPI and PostgreSQL through Firebase Data Connect. Built reconciliation workflows that preserved the source records for tenants, roles, batches, and enrollments. Consolidated the ASV and SLH apps into one monorepo.',
    highlights: [
      'Built a five-agent HR onboarding workflow with Google ADK and regression checks. Used ADK 2.0 and Vertex AI to aggregate business data and generate reports.',
      'Connected BigQuery, AWS Cost Explorer, OpenAI, and Zoom billing through read-only Python MCP tools. Built the PostgreSQL data layer and a React and TypeScript dashboard for tracking spend.',
      'Delivered milestone invoicing, payment tracking, and SHA-256 integrity checks. Fixed double-counted charges and invoice-month filtering, and added Gmail budget alerts on Cloud Run.',
    ],
    tags: ['Google ADK', 'Vertex AI', 'MCP', 'FastAPI', 'PostgreSQL', 'Firebase Data Connect', 'React'],
  },
  {
    role: 'Software Engineer Intern — NLP / ML', company: 'Flying Stock Technologies', date: 'Mar 2025 — Apr 2025', place: 'Bengaluru',
    description: 'Improved a transformer-based NLP model to an F1-score of 0.85 through tokenization, augmentation, and hyperparameter tuning. Reduced preprocessing time by 30% with feature engineering and optimized pipelines.',
    tags: ['Transformers', 'NLP', 'Pandas', 'NumPy'],
  },
  {
    role: 'AI and MERN Stack Intern — Agentic AI', company: 'Capabl Learning', date: 'Jun 2024 — Jul 2024', place: 'Bengaluru',
    description: 'Developed multi-step agentic workflows with LLM decision logic and REST APIs. Built Node.js and MongoDB services to connect AI agents with web frontends.',
    tags: ['Agentic AI', 'Node.js', 'MongoDB', 'REST APIs'],
  },
];

export const skillGroups = [
  { title: 'Agentic AI & LLM', items: ['Google ADK', 'Vertex AI', 'Gemini', 'LangChain', 'RAG', 'Ollama', 'LLaMA3', 'Prompt Engineering', 'Multi-Agent Orchestration'] },
  { title: 'AI / ML', items: ['NLP', 'Transformer Models', 'Scikit-learn', 'PyTorch', 'TensorFlow', 'FAISS', 'Classification', 'Hyperparameter Optimization', 'OpenCV', 'MediaPipe'] },
  { title: 'Data Engineering', items: ['Pandas', 'NumPy', 'SQL', 'Data Augmentation', 'ETL Pipelines', 'Feature Engineering', 'STFT', 'Tokenization'] },
  { title: 'Backend', items: ['Python', 'Node.js', 'Express.js', 'FastAPI', 'Flask', 'REST APIs', 'MCP', 'React', 'TypeScript', 'PostgreSQL', 'SQL', 'MySQL', 'MongoDB', 'SQLite', 'Redis', 'Firebase', 'Firestore', 'JWT'] },
  { title: 'DevOps & Deployment', items: ['Docker', 'Git', 'CI/CD', 'GitHub Actions', 'Model Deployment', 'Unit Testing', 'Postman', 'Streamlit', 'VS Code'] },
  { title: 'Cloud', items: ['Google Cloud (GCP)', 'Cloud Functions', 'Cloud Run', 'Cloud SQL', 'Firebase', 'Data Connect', 'AWS'] },
];

export const certifications = [
  { name: 'Claude Certified Developer - Foundations', issuer: 'Anthropic', url: 'https://www.credly.com/badges/4b9dcf71-15d9-479f-ad0c-938302d124af' },
  { name: 'Generative AI for Software Development', issuer: 'IBM' },
  { name: 'Classifying Data using IBM Granite', issuer: 'IBM' },
  { name: 'API Fundamentals — Student Expert', issuer: 'Postman' },
  { name: 'SQL Bootcamp', issuer: 'Udemy' },
  { name: 'HTML, CSS, JavaScript and PHP', issuer: 'Infosys Springboard' },
];

export const achievements = [
  { name: 'GENX Gen AI Hackathon', detail: 'Runner-up' },
  { name: 'Smart India Hackathon', detail: 'Participant' },
  { name: 'BITS Pilani Hackathon', detail: 'Participant' },
  { name: 'SAP Hackfest', detail: 'Participant' },
];
