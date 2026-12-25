import type { Project } from '../types';

const gh = (repo: string) => `https://github.com/ayushkumar9122006/${repo}`;

export const projects: Project[] = [
  {
    id: 'quizee',
    index: '01',
    name: 'QuiZee',
    category: 'EdTech · Full-Stack Development',
    status: 'Live product',
    accent: 'violet',
    visual: 'quizee',
    summary: 'An examination and performance analytics platform designed for JEE aspirants.',
    problem:
      'Aspirants need to practise on a screen that behaves like the real JEE CBT, and then understand where their marks went, not just the total.',
    approach:
      'A React front end over an async FastAPI and PostgreSQL backend. Scoring happens on the server, answer keys never reach the browser before submission, and a layout-aware parser turns question-paper PDFs into tests.',
    highlight: {
      value: '18 s → 0.5 s',
      text: 'Cut My Progress page load by reading saved statistics instead of recomputing them (benchmark: 2,000 students × 10 tests).',
    },
    features: {
      heading: 'Key features',
      items: [
        'JEE Main CBT-style exam screen with server timer and autosave',
        'Automatic evaluation with configurable negative and partial marking',
        'Rank, percentile, leaderboard and chapter-level analytics',
        'Question import from PDF, plus OCR from photos',
        'Mistake notebook with spaced re-attempts after 3, 7 and 21 days',
        'Installable PWA with resume after crash or device switch',
      ],
    },
    stack: ['React', 'Vite', 'FastAPI', 'PostgreSQL', 'SQLAlchemy', 'Neon', 'Tesseract.js', 'Docker'],
    repo: { url: gh('Quizee'), isPublic: false },
    demo: 'https://quizee-family.vercel.app',
    notes: [
      'Lab load test: 250 students writing a test at once, p95 81 ms and no errors (API on one CPU core).',
      'Screenshots come from a local copy filled with demo data. No real students appear.',
    ],
    gallery: [
      { src: '/images/quizee-exam.webp', alt: 'QuiZee exam screen with question palette and timers', width: 1200, height: 755 },
      { src: '/images/quizee-result.webp', alt: 'QuiZee result and analysis page', width: 1200, height: 755 },
      { src: '/images/quizee-progress.webp', alt: 'QuiZee progress dashboard', width: 1200, height: 755 },
      { src: '/images/quizee-home.webp', alt: 'QuiZee student home screen', width: 1200, height: 755 },
    ],
  },
  {
    id: 'omnimind',
    index: '02',
    name: 'OmniMind AI',
    category: 'Artificial Intelligence · Multimodal RAG',
    status: 'In development · design stage',
    accent: 'cyan',
    visual: 'omnimind',
    summary:
      'A multimodal retrieval-augmented generation system, currently being designed, that answers questions across lectures, PDFs, images and documents with verifiable citations.',
    problem:
      'Knowledge is locked in videos, scanned pages, slides and diagrams. Single-format chat tools cannot combine them, and general chatbots can state wrong answers without showing a source.',
    approach:
      'The planned design gives every file type its own ingestion pipeline into one searchable representation, then combines dense and BM25 search, rank fusion and cross-encoder reranking. Claims are cited to a page, slide or timestamp, and the system abstains when evidence is missing.',
    features: {
      heading: 'Planned capabilities (not yet built)',
      items: [
        'Video, PDF, image, DOCX, PPTX and TXT ingestion',
        'Hybrid retrieval with reciprocal rank fusion and reranking',
        'Citations to the exact page, slide or video timestamp',
        'Agentic multi-step answering with LangGraph',
        'Measured evaluation: Recall@K, MRR, nDCG, faithfulness',
      ],
    },
    stack: ['React', 'TypeScript', 'FastAPI', 'Qdrant', 'PostgreSQL', 'Celery', 'LangGraph', 'Docker'],
    repo: { url: gh('omnimind-rag'), isPublic: false },
    notes: ['Status: architecture and roadmap complete, implementation starting. The stack above is the planned one.'],
  },
  {
    id: 'deepfake',
    index: '03',
    name: 'Unsupervised Deepfake Video Detection',
    category: 'Machine Learning · Computer Vision',
    status: 'Research',
    accent: 'magenta',
    visual: 'deepfake',
    summary: 'Detecting manipulated video without manually labelled training data.',
    problem:
      'Supervised detectors need large, accurately labelled datasets, and they degrade when labels are scarce or poisoned.',
    approach:
      'Hand-crafted texture features from the eyes and mouth are clustered with KMeans and a Gaussian Mixture Model to create pseudo-labels. An M2TR transformer then learns from them with contrastive loss, and videos are judged by how consistent their features stay from frame to frame.',
    highlight: { value: '126,039', text: 'face images pseudo-labelled in the largest run, with no human annotation.' },
    features: {
      heading: 'Pipeline',
      items: [
        'Face and landmark detection with dlib and MTCNN',
        'KMeans and GMM clustering to generate pseudo-labels',
        'M2TR transformer with enhanced contrastive learning',
        'Confident-sample selection to refine labels during training',
        'Video-level verdict from inter-frame correlation',
      ],
    },
    stack: ['Python', 'PyTorch', 'scikit-learn', 'OpenCV', 'dlib', 'NumPy'],
    repo: { url: gh('DEEPFAKE-DETECTION'), isPublic: true },
    notes: [
      'Builds on the method of Qiao et al., “Fully Unsupervised Deepfake Video Detection via Enhanced Contrastive Learning”, IEEE TPAMI 2024, with an M2TR backbone.',
      'Clusters overlap, so pseudo-label quality remains the main limitation.',
    ],
    gallery: [
      { src: '/images/deepfake-gmm.webp', alt: 'Scatter plot from the repository: GMM clusters of face features projected with PCA', width: 900, height: 644 },
    ],
  },
  {
    id: 'context-compression',
    index: '04',
    name: 'Context Compression for AI Agents',
    category: 'NLP · AI Agents',
    status: 'Reference implementation',
    accent: 'mint',
    visual: 'graph',
    summary: 'Graph-based memory that replaces a long chat history with a compact summary of what still matters.',
    problem:
      'Agents that resend the whole conversation on every turn burn tokens, and old or withdrawn details keep competing with current ones.',
    approach:
      'Each user turn is parsed into entities and relationships held in a knowledge graph. Changes of mind invalidate nodes instead of deleting them, and only the active state is compiled into the prompt, so the model spends its context on facts that are still true.',
    highlight: {
      value: '80–90% target',
      text: 'Intended context reduction. The bundled 14-turn demo currently goes from 130 to 44 estimated tokens (about 66%).',
    },
    features: {
      heading: 'What it does',
      items: [
        'Entity and relationship extraction (rules, or optionally Gemini)',
        'Persistent constraints that survive a long conversation',
        'Invalidation triggers such as “scratch that”',
        'Dense “active memory” summary for small-context models',
        'Token and compression-ratio metrics with a validation suite',
      ],
    },
    stack: ['Python', 'Knowledge graph', 'Gemini API', 'OpenAI API'],
    repo: { url: gh('Context-Compression-for-AI-Agents'), isPublic: true },
  },
  {
    id: 'pdf-gpt',
    index: '05',
    name: 'PDF-GPT',
    category: 'Generative AI · RAG',
    accent: 'blue',
    visual: 'pdfgpt',
    summary: 'A local document question-answering system that helps users retrieve relevant information from large PDF documents.',
    problem: 'Finding one answer in a long PDF is slow, and uploading private documents to a cloud model is not always acceptable.',
    approach:
      'Text is extracted and chunked, embedded with Sentence Transformers (all-MiniLM-L6-v2) and indexed in FAISS. The closest chunks are passed to a model served locally by Ollama, so documents stay on the machine.',
    features: {
      heading: 'Key features',
      items: [
        'PDF upload through a Streamlit interface',
        'Flask REST backend with separated modules',
        'Persistent FAISS vector index',
        'Choice of local models through Ollama',
        'Settings in a single TOML file',
      ],
    },
    stack: ['Python', 'Sentence Transformers', 'FAISS', 'Ollama', 'Flask', 'Streamlit'],
    repo: { url: gh('PDF-GPT'), isPublic: true },
  },
];
