import { Bot, Eye, HeartPulse, Pickaxe, Stethoscope, Trophy, Mic, Thermometer, Brain } from 'lucide-react';

export const projects = [
  {
    id: 'apie-engine',
    title: 'APIE — Adaptive Personal Intelligence Engine',
    category: 'Desktop Intelligence | Behavioral AI | Markov Models',
    description: 'A privacy-first, local-first desktop intelligence system for Windows OS that observes user workflows (app switches, window titles, hotkeys, system telemetry), continuously builds a personalized behavioral model, and predicts next actions with 100% offline data sovereignty.',
    icon: Brain,
    color: '#A855F7',
    tags: ['Python 3.10+', 'SQLite (WAL)', 'SQLAlchemy', 'FastAPI', 'Pydantic', 'Win32 API', 'Pytest'],
    badges: ['Ongoing (Phase 2)', 'Flagship Project', '100% Local / Offline'],
    features: [
      'Multi-threaded crash-resilient OS observers tracking foreground windows, hotkeys, mouse & telemetry',
      'Real-time context enrichment extracting Chrome tabs/domains, Apple Music/Spotify, and IDE workspaces',
      'Time-aware Markov chain model P(App_{t+1} | App_t, Hour) trained dynamically on SQLite event logs',
      'Achieved 81.90% Top-3 accuracy and 55.36% Top-1 accuracy across 39,000+ real desktop events',
      'Automated work session boundary detection & confidence-scored classification (coding, browsing, media)',
      'Localhost-bound FastAPI service (http://127.0.0.1:8765) and CLI daily reporter/evaluator tools'
    ],
    isFlagship: true,
    impact: '81.90% Top-3 Accuracy (39k+ Events)',
    github: 'https://github.com/preetham-hs-2005'
  },
  {
    id: 'village-health',
    title: 'AI Village Health Companion',
    category: 'Agentic Voice AI | Edge LLM',
    description: 'Multilingual edge-deployed voice AI healthcare companion. Speech inputs route through a Scikit-learn symptom classifier before falling back to local LLaMA3 inference via Ollama for offline guidance.',
    icon: Stethoscope,
    color: '#2DD4BF',
    tags: ['Python', 'Ollama', 'LLaMA3', 'Streamlit', 'gTTS', 'Scikit-learn'],
    badges: ['Resume Project'],
    features: [
      'Voice input routing via Scikit-learn symptom classifier with local LLaMA3 fallback',
      'Multilingual TTS output in English, Hindi, and Kannada via gTTS',
      'User profiling and configurable follow-up decision flows',
      'Packaged for edge deployment on low-resource hardware without cloud dependency'
    ],
    isFlagship: false,
    impact: 'Offline Multilingual Edge AI',
    github: 'https://github.com/VishwaMohan7/AI-village-health-companion.git'
  },
  {
    id: 'rag-chatbot',
    title: 'AI Document Intelligence',
    category: 'Agentic RAG & Vector Retrieval',
    description: 'Agent-based document intelligence platform using LangChain workflows for query analysis, multi-document comparison, citation generation, and web-augmented retrieval with FAISS vector embeddings.',
    icon: Bot,
    color: '#7B61FF',
    tags: ['Python', 'LangChain', 'FAISS', 'OpenAI', 'Docker'],
    badges: ['Resume Project'],
    features: [
      'Agent-based LangChain workflows for query analysis & multi-document comparison',
      'Citation generation and web-augmented retrieval pipelines',
      'FAISS hybrid vector retrieval grounding LLM responses in source documents',
      'Containerized with Docker for portable and reliable model deployment'
    ],
    isFlagship: false,
    impact: 'Measurably Reduced Hallucination Rate',
    github: 'https://github.com/preetham-hs-2005/RAG-ChatBot.git'
  },
  {
    id: 'audio-denoiser',
    title: 'Audio Denoiser & Speech Enhancement',
    category: 'Deep Learning | Audio DSP',
    description: 'Designed and trained a 1D U-Net Spectrogram neural network (~7.8M parameters) with skip connections on 11,572 paired noisy/clean audio samples at 16kHz using composite MSE + L1 loss.',
    icon: Mic,
    color: '#60A5FA',
    tags: ['Python', 'PyTorch', 'TensorFlow', 'Flask', 'NumPy', 'STFT'],
    badges: ['Resume Project'],
    features: [
      '7.8M parameter 1D U-Net spectrogram architecture with skip connections',
      'Trained on 11,572 paired samples with composite MSE + L1 loss & ReduceLROnPlateau',
      'Lazy-loading PyTorch Dataset with log1p scaling & per-frequency normalization',
      'Flask REST API serving denoised downloads with Griffin-Lim phase reconstruction'
    ],
    isFlagship: false,
    impact: '7.8M-Param Spectrogram U-Net',
    github: 'https://github.com/VishwaMohan7/audio-denoiser'
  },
  {
    id: 'eye-tracking',
    title: 'Real-Time Gaze Estimation System',
    category: 'Computer Vision | Real-Time ML',
    description: 'Architected a 7-module real-time gaze-to-cursor pipeline with quadratic regression calibration, head-pose compensation via MediaPipe transform matrices, and adaptive per-user EAR blink detection.',
    icon: Eye,
    color: '#00D4FF',
    tags: ['Python', 'OpenCV', 'MediaPipe', 'NumPy', 'Scikit-learn'],
    badges: ['Resume Project'],
    features: [
      '7-module gaze-to-cursor pipeline achieving stable low-latency control',
      '5-point and 9-point quadratic regression calibration routines',
      'Head-pose compensation using MediaPipe transform matrices',
      'Adaptive per-user EAR-baseline blink detection reducing false positives'
    ],
    isFlagship: false,
    impact: 'Low-Latency Gaze Control',
    github: 'https://github.com/preetham-hs-2005/Implementation-of-a-Real-Time-Gaze-Estimation-System.git'
  },
  {
    id: 'thermal-rgb',
    title: 'Multimodal Thermal-RGB Abnormality Detection',
    category: 'Computer Vision | Healthcare AI | Research',
    description: 'A cutting-edge multimodal AI system integrating thermal imaging and RGB camera data for non-invasive early physiological abnormality identification.',
    icon: Thermometer,
    color: '#FFB86C',
    tags: ['Python', 'PyTorch', 'OpenCV', 'Thermal Imaging', 'CNN'],
    badges: ['Research Project'],
    features: [
      'Multimodal thermal-RGB data fusion',
      'Early physiological abnormality detection',
      'Deep learning CNN classification',
      'Real-time monitoring and edge deployment'
    ],
    isFlagship: false,
    impact: 'Non-Invasive Multimodal AI',
    github: ''
  },
  {
    id: 'f1-prediction',
    title: 'F1 Prediction League Platform',
    category: 'AI & Analytics Platform',
    description: 'Formula 1 race outcome prediction and league platform with analytics, leaderboard flows, and telemetry-inspired UI.',
    icon: Trophy,
    color: '#FF1E56',
    tags: ['React', 'Node.js', 'Python', 'ML'],
    badges: ['Maintained regularly'],
    features: [
      'Race winner prediction models',
      'Prediction league workflows & leaderboard',
      'Team & driver performance analysis'
    ],
    isFlagship: false,
    url: 'https://f1predict.dev',
    impact: 'Predictive Race Analytics',
    github: 'https://github.com/preetham-hs-2005/f1-predict.git'
  },
  {
    id: 'mental-wellness',
    title: 'Mental Wellness Healthcare Platform',
    category: 'Healthcare SaaS',
    description: 'MERN mental wellness platform with therapist search, appointment scheduling, secure JWT authentication, scalable REST APIs, and role-based dashboards.',
    icon: HeartPulse,
    color: '#F472B6',
    tags: ['MongoDB', 'Express.js', 'React', 'Node.js', 'JWT'],
    features: [
      'Therapist discovery & booking',
      'Patient and therapist dashboards',
      'Role-based admin access & secure JWT auth'
    ],
    isFlagship: false,
    impact: 'Scalable Wellness Portal',
    github: 'https://github.com/preetham-hs-2005/Mental-Wellness-Healthcare.git'
  }
];

export const skills = {
  agentic: ['Agentic Workflows', 'LangChain', 'RAG', 'Ollama', 'LLaMA3', 'Google ADK 2.0', 'Vertex AI', 'Multi-Agent Orchestration', 'Prompt Engineering'],
  aiml: ['NLP', 'Transformer Fine-Tuning', '1D U-Net CNN', 'Scikit-learn', 'PyTorch', 'TensorFlow', 'FAISS', 'Markov Models', 'Classification & Regression'],
  dataEngineering: ['Pandas', 'NumPy', 'SQL', 'Data Augmentation', 'ETL Pipelines', 'Feature Engineering', 'STFT', 'Tokenization'],
  backend: ['Python', 'FastAPI', 'Node.js', 'Express.js', 'Flask', 'REST APIs', 'SQLAlchemy', 'JWT'],
  database: ['SQLite (WAL mode)', 'MySQL', 'MongoDB', 'FAISS Vector DB'],
  devops: ['Redis', 'Docker', 'Git', 'CI/CD', 'Model Deployment', 'Pytest', 'Win32 API', 'Postman', 'Streamlit', 'VS Code'],
  cloud: ['Google Cloud', 'AWS', 'Firebase'],
  programming: ['Python', 'Java', 'JavaScript', 'C', 'PHP', 'HTML', 'CSS']
};
