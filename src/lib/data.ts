import { Bot, Eye, HeartPulse, Pickaxe, Stethoscope, Trophy, Mic, Thermometer } from 'lucide-react';

export const projects = [
  {
    id: 'thermal-rgb',
    title: 'Multimodal Thermal-RGB Physiological Abnormality Detection',
    category: 'Computer Vision | Deep Learning | Healthcare AI | Research',
    description: 'A cutting-edge multimodal AI system that integrates thermal imaging and RGB camera data for early physiological abnormality detection. Enables non-invasive identification of potential health abnormalities by fusing thermal patterns with visual cues.',
    icon: Thermometer,
    color: '#FFB86C',
    tags: ['Python', 'PyTorch', 'OpenCV', 'Thermal Imaging', 'CNN'],
    badges: ['Research Project', 'Publication in Progress', 'Ongoing Research'],
    features: [
      'Multimodal thermal-RGB data fusion',
      'Early physiological abnormality detection',
      'Deep learning classification',
      'Real-time monitoring and edge deployment'
    ],
    isFlagship: true,
    impact: 'Multimodal health screening',
    github: ''
  },
  {
    id: 'audio-denoiser',
    title: 'AI Audio Denoiser & Speech Enhancement System',
    category: 'Artificial Intelligence | Deep Learning | Audio Signal Processing',
    description: 'An AI-powered speech enhancement platform that removes background noise from audio recordings using deep learning and DSP techniques. Users can upload audio, visualize spectrograms, compare waveforms, and download denoised audio.',
    icon: Mic,
    color: '#60A5FA',
    tags: ['Python', 'PyTorch/TensorFlow', 'Librosa', 'FastAPI', 'React'],
    features: [
      'AI-based speech enhancement',
      'Background noise removal',
      'Spectrogram visualization',
      'Before vs After waveform comparison',
      'Audio quality metrics and download'
    ],
    isFlagship: false,
    impact: 'Cleaner, intelligible speech',
    github: 'https://github.com/VishwaMohan7/audio-denoiser'
  },
  {
    id: 'eye-tracking',
    title: 'Real-Time Gaze Estimation System',
    category: 'Computer Vision & AI',
    description: 'Real-time gaze estimation system using computer vision and machine learning for attention analytics and accessibility workflows.',
    icon: Eye,
    color: '#00D4FF',
    tags: ['Python', 'OpenCV', 'MediaPipe', 'ML'],
    features: [
      'Eye movement prediction',
      'Optimized preprocessing pipeline',
      'Real-time webcam processing',
      'Low-latency gaze analysis'
    ],
    isFlagship: false,
    impact: 'Real-time gaze estimation',
    github: 'https://github.com/preetham-hs-2005/Implementation-of-a-Real-Time-Gaze-Estimation-System.git'
  },
  {
    id: 'village-health',
    title: 'AI Village Health Companion',
    category: 'Voice AI + LLM',
    description: 'Developed a multilingual AI-powered healthcare companion for rural users featuring voice interaction, symptom understanding, local LLM inference through Ollama, and multilingual health guidance generation.',
    icon: Stethoscope,
    color: '#2DD4BF',
    tags: ['Python', 'Streamlit', 'Ollama', 'LLaMA3', 'gTTS'],
    features: [
      'Voice input and speech-to-text',
      'Local LLM processing',
      'Multilingual response generation',
      'Offline-capable health guidance'
    ],
    impact: 'Rural health guidance',
    github: 'https://github.com/VishwaMohan7/AI-village-health-companion.git'
  },
  {
    id: 'f1-prediction',
    title: 'F1 Prediction League Platform',
    category: 'AI & Analytics Platform',
    description: 'Formula 1 race outcome prediction and league platform with analytics, leaderboard flows, and telemetry-inspired UI.',
    icon: Trophy,
    color: '#FF1E56',
    tags: ['React', 'Node.js', 'Python', 'ML'],
    features: [
      'Race winner prediction',
      'Prediction league workflows',
      'Team & driver performance analysis',
      'Analytics dashboard'
    ],
    isFlagship: false,
    url: 'https://f1predict.dev',
    badges: ['Maintained regularly'],
    impact: 'Predictive race insights',
    github: 'https://github.com/preetham-hs-2005/f1-predict.git'
  },
  {
    id: 'mental-wellness',
    title: 'Mental Wellness Healthcare Platform',
    category: 'Healthcare SaaS',
    description: 'Built a MERN mental wellness platform with therapist search, appointment scheduling, secure JWT authentication, scalable REST APIs, and role-based dashboards.',
    icon: HeartPulse,
    color: '#F472B6',
    tags: ['MongoDB', 'Express.js', 'React', 'Node.js', 'JWT'],
    features: [
      'Therapist discovery',
      'Appointment booking',
      'Patient and therapist dashboards',
      'Admin dashboard and secure user management'
    ],
    impact: 'Role-based wellness care',
    github: 'https://github.com/preetham-hs-2005/Mental-Wellness-Healthcare.git'
  },
  {
    id: 'rag-chatbot',
    title: 'AI Document Intelligence',
    category: 'RAG & Retrieval Systems',
    description: 'RAG platform for intelligent document querying using semantic search, retrieved context, and LLM-grounded answers.',
    icon: Bot,
    color: '#7B61FF',
    tags: ['Python', 'LangChain', 'FAISS', 'OpenAI'],
    features: [
      'PDF intelligent upload',
      'Semantic vector search',
      'Context-aware AI answers',
      'Advanced retrieval layer'
    ],
    impact: 'Grounded document answers',
    github: 'https://github.com/preetham-hs-2005/RAG-ChatBot.git'
  },
  {
    id: 'minecraft-mods',
    title: 'Minecraft Mods Collection',
    category: 'Game Development',
    description: 'Custom gameplay enhancements developed using Java for the Minecraft ecosystem.',
    icon: Pickaxe,
    color: '#4ADE80',
    tags: ['Java', 'Forge', 'Modding'],
    features: [
      'Custom gameplay mechanics',
      'Performance enhancements',
      'Advanced mod architecture'
    ],
    impact: 'Java gameplay systems',
    github: 'https://github.com/preetham-hs-2005/DeathShuffle-Mod.git'
  }
];

export const skills = {
  frontend: ['React', 'Tailwind', 'JavaScript', 'HTML', 'CSS'],
  backend: ['Node.js', 'Express', 'REST APIs', 'Java'],
  programming: ['Python', 'Java', 'JavaScript', 'C'],
  database: ['MongoDB', 'MySQL'],
  cloud: ['AWS', 'Firebase'],
  aiml: ['NLP', 'Transformer Models', 'RAG', 'LLM Integration', 'OpenCV'],
  tools: ['Git', 'Postman', 'Streamlit', 'VS Code']
};
