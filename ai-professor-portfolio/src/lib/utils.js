import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs) {
  return twMerge(clsx(inputs))
}

export function formatDate(date) {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  }).format(new Date(date))
}

export function truncate(str, length = 100) {
  if (str.length <= length) return str
  return str.slice(0, length) + '...'
}

export const skillsData = [
  { name: 'Python', level: 95, category: 'Programming', icon: 'Code2' },
  { name: 'TensorFlow', level: 90, category: 'ML/DL', icon: 'Brain' },
  { name: 'PyTorch', level: 88, category: 'ML/DL', icon: 'Flame' },
  { name: 'Scikit-Learn', level: 92, category: 'ML/DL', icon: 'BarChart3' },
  { name: 'NLP', level: 85, category: 'AI', icon: 'MessageSquare' },
  { name: 'Deep Learning', level: 90, category: 'AI', icon: 'Network' },
  { name: 'SQL', level: 88, category: 'Data', icon: 'Database' },
  { name: 'Tableau', level: 82, category: 'Visualization', icon: 'PieChart' },
  { name: 'Power BI', level: 80, category: 'Visualization', icon: 'BarChart' },
  { name: 'Data Analytics', level: 92, category: 'Data', icon: 'TrendingUp' },
  { name: 'Blockchain', level: 75, category: 'Emerging', icon: 'Link' },
  { name: 'Research Writing', level: 95, category: 'Academic', icon: 'FileText' },
  { name: 'API Development', level: 85, category: 'Programming', icon: 'Globe' },
  { name: 'MLOps', level: 78, category: 'DevOps', icon: 'Cloud' },
]

export const projectsData = [
  {
    id: 1,
    title: 'Pneumonia Detection using Transfer Learning',
    description: 'Deep learning model for automated pneumonia detection from chest X-rays using ResNet50 and VGG16 architectures with 96.5% accuracy.',
    image: '/images/project-pneumonia.jpg',
    tech: ['Python', 'TensorFlow', 'Keras', 'OpenCV', 'Flask'],
    github: 'https://github.com',
    demo: 'https://demo.com',
    category: 'Computer Vision'
  },
  {
    id: 2,
    title: 'Sentiment Analysis using BERT',
    description: 'Fine-tuned BERT model for multi-class sentiment analysis on social media data with 94% F1-score across 5 emotion categories.',
    image: '/images/project-sentiment.jpg',
    tech: ['PyTorch', 'Transformers', 'BERT', 'NLP', 'FastAPI'],
    github: 'https://github.com',
    demo: 'https://demo.com',
    category: 'NLP'
  },
  {
    id: 3,
    title: 'Skin Disease Classification',
    description: 'CNN-based dermatological diagnosis system classifying 23 skin conditions with explainable AI using Grad-CAM visualizations.',
    image: '/images/project-skin.jpg',
    tech: ['Python', 'PyTorch', 'Grad-CAM', 'React', 'FastAPI'],
    github: 'https://github.com',
    demo: 'https://demo.com',
    category: 'Healthcare AI'
  },
  {
    id: 4,
    title: 'RCNN Object Detection',
    description: 'Real-time object detection system using Faster R-CNN for industrial quality inspection with 30 FPS processing speed.',
    image: '/images/project-rcnn.jpg',
    tech: ['PyTorch', 'OpenCV', 'CUDA', 'Docker', 'AWS'],
    github: 'https://github.com',
    demo: 'https://demo.com',
    category: 'Computer Vision'
  },
  {
    id: 5,
    title: 'AI Chatbot with RAG',
    description: 'Retrieval-Augmented Generation chatbot for academic queries using LangChain, Pinecone vector DB, and GPT-4 integration.',
    image: '/images/project-chatbot.jpg',
    tech: ['LangChain', 'OpenAI', 'Pinecone', 'Next.js', 'TypeScript'],
    github: 'https://github.com',
    demo: 'https://demo.com',
    category: 'Generative AI'
  },
  {
    id: 6,
    title: 'Blockchain Academic Verification',
    description: 'Decentralized academic credential verification system using Ethereum smart contracts and IPFS for document storage.',
    image: '/images/project-blockchain.jpg',
    tech: ['Solidity', 'Ethereum', 'IPFS', 'React', 'Web3.js'],
    github: 'https://github.com',
    demo: 'https://demo.com',
    category: 'Blockchain'
  },
]

export const publicationsData = [
  {
    id: 1,
    title: 'Deep Learning Approaches for Medical Image Analysis: A Comprehensive Review',
    journal: 'IEEE Transactions on Medical Imaging',
    year: 2024,
    citations: 45,
    doi: '10.1109/TMI.2024.123456',
    pdf: '/notes/paper1.pdf',
    abstract: 'This paper presents a comprehensive review of deep learning techniques applied to medical image analysis...'
  },
  {
    id: 2,
    title: 'BERT-based Sentiment Analysis for Educational Feedback Systems',
    journal: 'Journal of Educational Data Mining',
    year: 2023,
    citations: 32,
    doi: '10.5281/jedm.2023.789012',
    pdf: '/notes/paper2.pdf',
    abstract: 'We propose a novel BERT-based approach for analyzing student feedback in educational environments...'
  },
  {
    id: 3,
    title: 'Blockchain-Enabled Academic Credential Verification: Architecture and Implementation',
    journal: 'Computers & Education',
    year: 2023,
    citations: 28,
    doi: '10.1016/j.compedu.2023.456789',
    pdf: '/notes/paper3.pdf',
    abstract: 'This work presents a blockchain-based solution for secure and transparent academic credential verification...'
  },
  {
    id: 4,
    title: 'Ensemble Methods for Pneumonia Detection in Chest X-Rays',
    journal: 'Medical Image Analysis',
    year: 2022,
    citations: 56,
    doi: '10.1016/j.media.2022.123456',
    pdf: '/notes/paper4.pdf',
    abstract: 'An ensemble deep learning approach combining multiple CNN architectures for improved pneumonia detection...'
  },
]

export const teachingData = [
  {
    id: 1,
    period: '2022 - Present',
    role: 'Assistant Professor',
    institution: 'University of Technology',
    subjects: ['Machine Learning', 'Deep Learning', 'Data Mining'],
    achievements: ['Developed new AI curriculum', 'Mentored 50+ students', 'Published 4 papers']
  },
  {
    id: 2,
    period: '2020 - 2022',
    role: 'Visiting Faculty',
    institution: 'Institute of Data Science',
    subjects: ['Neural Networks', 'Python Programming', 'NLP'],
    achievements: ['Conducted 10 workshops', 'Supervised 15 projects']
  },
  {
    id: 3,
    period: '2018 - 2020',
    role: 'Research Associate',
    institution: 'AI Research Lab',
    subjects: ['Soft Computing', 'Fuzzy Logic', 'Genetic Algorithms'],
    achievements: ['Co-authored 6 papers', 'Led research team of 5']
  },
]

export const notesData = [
  {
    id: 1,
    subject: 'Machine Learning',
    topic: 'Supervised Learning Algorithms',
    description: 'Comprehensive notes covering regression, classification, SVM, and ensemble methods.',
    type: 'PDF',
    size: '12.5 MB',
    downloads: 2340,
    semester: '5th',
    date: '2024-01-15',
    icon: 'Brain',
    color: 'from-blue-500 to-cyan-500'
  },
  {
    id: 2,
    subject: 'Deep Learning',
    topic: 'Neural Network Architectures',
    description: 'Detailed explanation of CNN, RNN, LSTM, and Transformer architectures with code examples.',
    type: 'PDF',
    size: '18.2 MB',
    downloads: 1890,
    semester: '6th',
    date: '2024-02-01',
    icon: 'Network',
    color: 'from-purple-500 to-pink-500'
  },
  {
    id: 3,
    subject: 'NLP',
    topic: 'Transformer Models & BERT',
    description: 'Complete guide to attention mechanisms, BERT, GPT, and modern NLP pipelines.',
    type: 'PPT',
    size: '25.8 MB',
    downloads: 1560,
    semester: '7th',
    date: '2024-02-20',
    icon: 'MessageSquare',
    color: 'from-green-500 to-emerald-500'
  },
  {
    id: 4,
    subject: 'Blockchain',
    topic: 'Smart Contracts & DApps',
    description: 'Introduction to Ethereum, Solidity programming, and decentralized application development.',
    type: 'PDF',
    size: '15.3 MB',
    downloads: 1230,
    semester: '8th',
    date: '2024-03-05',
    icon: 'Link',
    color: 'from-orange-500 to-red-500'
  },
  {
    id: 5,
    subject: 'Soft Computing',
    topic: 'Fuzzy Logic & Genetic Algorithms',
    description: 'Fundamentals of fuzzy sets, membership functions, genetic algorithms, and hybrid systems.',
    type: 'PDF',
    size: '10.1 MB',
    downloads: 2100,
    semester: '6th',
    date: '2024-01-28',
    icon: 'Cpu',
    color: 'from-yellow-500 to-orange-500'
  },
  {
    id: 6,
    subject: 'Python Programming',
    topic: 'Advanced Python for Data Science',
    description: 'NumPy, Pandas, Matplotlib, Scikit-learn, and best practices for data science workflows.',
    type: 'PDF',
    size: '22.4 MB',
    downloads: 3450,
    semester: '4th',
    date: '2024-01-10',
    icon: 'Code2',
    color: 'from-blue-600 to-indigo-600'
  },
  {
    id: 7,
    subject: 'Data Mining',
    topic: 'Association Rules & Clustering',
    description: 'Apriori algorithm, FP-Growth, K-means, hierarchical clustering, and DBSCAN.',
    type: 'PPT',
    size: '16.7 MB',
    downloads: 1780,
    semester: '5th',
    date: '2024-02-15',
    icon: 'Database',
    color: 'from-teal-500 to-cyan-500'
  },
  {
    id: 8,
    subject: 'Computer Vision',
    topic: 'Image Processing Fundamentals',
    description: 'Image filtering, edge detection, feature extraction, and OpenCV implementation.',
    type: 'PDF',
    size: '20.5 MB',
    downloads: 1450,
    semester: '7th',
    date: '2024-03-01',
    icon: 'Eye',
    color: 'from-pink-500 to-rose-500'
  },
]

export const coursesData = [
  {
    id: 1,
    title: 'Machine Learning Masterclass',
    duration: '12 Weeks',
    level: 'Intermediate',
    students: 1250,
    lectures: 48,
    assignments: 12,
    quizzes: 6,
    image: '/images/course-ml.jpg',
    description: 'Comprehensive machine learning course covering supervised, unsupervised, and reinforcement learning.',
    syllabus: ['Linear Regression', 'Classification', 'SVM', 'Ensemble Methods', 'Clustering', 'Dimensionality Reduction']
  },
  {
    id: 2,
    title: 'Deep Learning Specialization',
    duration: '16 Weeks',
    level: 'Advanced',
    students: 890,
    lectures: 64,
    assignments: 16,
    quizzes: 8,
    image: '/images/course-dl.jpg',
    description: 'Deep dive into neural networks, CNNs, RNNs, Transformers, and generative models.',
    syllabus: ['Neural Networks', 'CNNs', 'RNNs & LSTMs', 'Transformers', 'GANs', 'Transfer Learning']
  },
  {
    id: 3,
    title: 'Natural Language Processing',
    duration: '10 Weeks',
    level: 'Intermediate',
    students: 650,
    lectures: 40,
    assignments: 10,
    quizzes: 5,
    image: '/images/course-nlp.jpg',
    description: 'From text preprocessing to large language models - complete NLP pipeline.',
    syllabus: ['Text Preprocessing', 'Word Embeddings', 'RNNs for Text', 'Attention Mechanisms', 'BERT & GPT', 'LLM Applications']
  },
  {
    id: 4,
    title: 'Blockchain Fundamentals',
    duration: '8 Weeks',
    level: 'Beginner',
    students: 420,
    lectures: 32,
    assignments: 8,
    quizzes: 4,
    image: '/images/course-blockchain.jpg',
    description: 'Introduction to blockchain technology, cryptocurrencies, and smart contract development.',
    syllabus: ['Blockchain Basics', 'Cryptography', 'Consensus Mechanisms', 'Ethereum', 'Solidity', 'DApp Development']
  },
]

export const blogPosts = [
  {
    id: 1,
    title: 'Understanding Attention Mechanisms in Transformers',
    excerpt: 'A deep dive into how attention mechanisms work and why they revolutionized NLP.',
    category: 'Deep Learning',
    date: '2024-03-15',
    readTime: '8 min read',
    image: '/images/blog-attention.jpg',
    tags: ['Transformers', 'NLP', 'Attention']
  },
  {
    id: 2,
    title: 'MLOps Best Practices for Production Systems',
    excerpt: 'Essential practices for deploying, monitoring, and maintaining ML models in production.',
    category: 'MLOps',
    date: '2024-03-10',
    readTime: '12 min read',
    image: '/images/blog-mlops.jpg',
    tags: ['MLOps', 'Production', 'DevOps']
  },
  {
    id: 3,
    title: 'Data Science Roadmap 2024',
    excerpt: 'Complete learning path from beginner to advanced data scientist with resources.',
    category: 'Career',
    date: '2024-03-05',
    readTime: '15 min read',
    image: '/images/blog-roadmap.jpg',
    tags: ['Career', 'Roadmap', 'Learning']
  },
  {
    id: 4,
    title: 'Introduction to Generative AI with Diffusion Models',
    excerpt: 'Understanding diffusion models and their applications in image generation.',
    category: 'Generative AI',
    date: '2024-02-28',
    readTime: '10 min read',
    image: '/images/blog-diffusion.jpg',
    tags: ['Generative AI', 'Diffusion', 'Computer Vision']
  },
]

export const testimonials = [
  {
    id: 1,
    name: 'Sarah Johnson',
    role: 'MS Student',
    content: 'The Machine Learning course completely transformed my understanding of AI. The practical projects and clear explanations made complex concepts accessible.',
    rating: 5,
    avatar: 'SJ'
  },
  {
    id: 2,
    name: 'Michael Chen',
    role: 'Research Assistant',
    content: 'Working under Dr. Professor guidance on the NLP project was an incredible learning experience. His mentorship helped me publish my first paper.',
    rating: 5,
    avatar: 'MC'
  },
  {
    id: 3,
    name: 'Priya Sharma',
    role: 'Undergraduate Student',
    content: 'The notes and study materials are incredibly comprehensive. They helped me ace my exams and build a strong foundation in data science.',
    rating: 5,
    avatar: 'PS'
  },
  {
    id: 4,
    name: 'David Kim',
    role: 'PhD Candidate',
    content: 'His research insights and methodology guidance were invaluable for my dissertation. A truly exceptional mentor and researcher.',
    rating: 5,
    avatar: 'DK'
  },
]

export const achievements = [
  { label: 'Research Papers', value: 24, suffix: '+' },
  { label: 'Projects Completed', value: 15, suffix: '+' },
  { label: 'Workshops Conducted', value: 35, suffix: '+' },
  { label: 'Students Mentored', value: 500, suffix: '+' },
  { label: 'Certifications', value: 12, suffix: '' },
  { label: 'Citations', value: 850, suffix: '+' },
]
