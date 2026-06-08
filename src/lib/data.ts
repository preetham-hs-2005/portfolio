import { Eye, Trophy, Bot, Pickaxe, Scale, Library } from 'lucide-react';

export const projects = [
  {
    id: 'eye-tracking',
    title: 'Eye Tracking System',
    description: 'Real-time eye tracking and gaze estimation system using Computer Vision and Machine Learning.',
    icon: Eye,
    color: '#00D4FF',
    tags: ['Python', 'OpenCV', 'ML', 'NumPy'],
    features: [
      'Eye detection & Face tracking',
      'Gaze estimation with ML',
      'Real-time webcam processing',
      'OpenCV based tracking'
    ],
    isFlagship: true,
    impact: '98% accuracy in detection',
    github: 'https://github.com/preetham-hs-2005'
  },
  {
    id: 'f1-prediction',
    title: 'F1 Prediction System',
    description: 'Machine Learning based Formula 1 race outcome prediction system with telemetry UI.',
    icon: Trophy,
    color: '#FF1E56',
    tags: ['Python', 'Pandas', 'ML', 'Scikit-Learn'],
    features: [
      'Race winner prediction',
      'Historical analytics dashboard',
      'Team & Driver performance analysis',
      'Telemetry-inspired UI'
    ],
    impact: 'Predicting with 85% confidence',
    github: 'https://github.com/preetham-hs-2005'
  },
  {
    id: 'rag-chatbot',
    title: 'AI Document Intelligence',
    description: 'RAG platform for intelligent document querying using semantic search and LLMs.',
    icon: Bot,
    color: '#7B61FF',
    tags: ['Python', 'LangChain', 'VectorDB', 'OpenAI'],
    features: [
      'PDF Intelligent Upload',
      'Semantic Vector Search',
      'Context-Aware AI Answers',
      'Advanced Retrieval Layer'
    ],
    impact: 'Instant data retrieval from 1000+ pages',
    github: 'https://github.com/preetham-hs-2005/RAG-ChatBot'
  },
  {
    id: 'minecraft-mods',
    title: 'Minecraft Mods Collection',
    description: 'Custom gameplay enhancements developed using Java for the Minecraft ecosystem.',
    icon: Pickaxe,
    color: '#4ADE80',
    tags: ['Java', 'Forge', 'Modding'],
    features: [
      'Custom gameplay mechanics',
      'Performance enhancements',
      'Advanced mod architecture'
    ],
    impact: 'Thousands of lines of Java code',
    github: 'https://github.com/preetham-hs-2005'
  },
  {
    id: 'cloud-legal',
    title: 'Cloud Legal Advisor',
    description: 'Cloud-based legal consultation platform with integrated AI assistant.',
    icon: Scale,
    color: '#FACC15',
    tags: ['React', 'Firebase', 'Cloud Functions'],
    features: [
      'Legal AI Chatbot',
      'Document Management',
      'Appointment Scheduling'
    ],
    impact: 'Automating legal triage',
    github: 'https://github.com/preetham-hs-2005'
  },
  {
    id: 'library-mgmt',
    title: 'Library Management System',
    description: 'Enterprise Java application for modern library operations.',
    icon: Library,
    color: '#94A3B8',
    tags: ['Java', 'Swing', 'MySQL'],
    features: [
      'Automated Book Reservation',
      'Fine Calculation Logic',
      'Admin Control Panel'
    ],
    impact: 'Digitalizing campus operations',
    github: 'https://github.com/preetham-hs-2005'
  }
];

export const skills = {
  frontend: ['React', 'Tailwind', 'JavaScript', 'HTML', 'CSS'],
  backend: ['Node.js', 'Express', 'Firebase', 'Java'],
  programming: ['Python', 'Java', 'JavaScript', 'C++'],
  database: ['MongoDB', 'MySQL', 'PostgreSQL'],
  aiml: ['Machine Learning', 'OpenCV', 'NLP', 'Generative AI'],
  tools: ['Git', 'GitHub', 'Postman', 'Vercel']
};
