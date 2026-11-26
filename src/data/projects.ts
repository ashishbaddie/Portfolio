export type Shot = { src: string; alt: string; caption: string; w: number; h: number };
export type Project = {
  slug: string; kicker: string; title: string; tagline: string; stack: string[];
  notes: { label: string; text: string }[];
  shots: Shot[];
  pipeline?: { step: string; text: string }[];
  metrics?: { value: string; label: string }[];
  caveat?: string;
  links: { live?: string; repo: string };
  study: { problem: string; architecture: { label: string; text: string }[]; decisions: string[]; evidence: string[]; limitations: string[] };
};

export const projects: Project[] = [
  {
    slug: 'chattr',
    kicker: 'Project 01 / Real-time systems',
    title: 'Chattr',
    tagline: 'A modern, real-time chat application built with React, Express, Socket.io, and Prisma. Chattr provides a seamless messaging experience with user authentication, online status tracking, and customizable themes.',
    stack: ['React', 'Zustand', 'Node.js', 'Express', 'Socket.IO', 'PostgreSQL', 'Prisma ORM', 'JWT'],
    notes: [
      { label: 'Auth', text: 'JWT-based signup/login and protected REST API routes.' },
      { label: 'Real-time', text: 'Socket.IO messaging and online/offline presence.' },
      { label: 'Data', text: 'Messages persisted in PostgreSQL through Prisma ORM.' },
      { label: 'Stack', text: 'React with Zustand on the frontend, Node.js and Express on the backend.' },
    ],
    shots: [
      { src: '/projects/chattr-login.webp', alt: 'Chattr sign-in screen with email and password fields', caption: 'Fig. 01 / Secure sign-in', w: 1600, h: 867 },
      { src: '/projects/chattr-chat.webp', alt: 'Chattr conversation view with a contacts list and message thread', caption: 'Fig. 02 / Contacts and conversation', w: 1600, h: 863 },
    ],
    links: { live: 'https://chattr-f137.onrender.com', repo: 'https://github.com/ashishbaddie/Chattr' },
    study: {
      problem: 'A chat product has to know who each user is, deliver messages as they are sent, and keep the history after a refresh.',
      architecture: [
        { label: 'Client', text: 'React frontend with Zustand state.' },
        { label: 'REST API', text: 'Node.js and Express, with JWT-protected routes for signup, login and data.' },
        { label: 'Real-time', text: 'Socket.IO connection for messaging and online/offline presence.' },
        { label: 'Database', text: 'PostgreSQL accessed through Prisma ORM.' },
      ],
      decisions: [
        'JWT-based authentication with protected REST API routes.',
        'Real-time delivery over Socket.IO, alongside the REST API rather than instead of it.',
        'Messages persisted in PostgreSQL via Prisma ORM so conversations survive reloads.',
        'Deployed live on Render.',
      ],
      evidence: ['Working live demo and public source repository.', 'Screenshots of the sign-in and conversation views.'],
      limitations: [],
    },
  },
  {
    slug: 'resume-intelligence',
    kicker: 'Project 02 / IBM PBEL internship project',
    title: 'LLM-powered resume screening & candidate ranking',
    tagline: 'Smart Resume Screening compares job descriptions with one or more PDF resumes, extracts structured evidence, and produces transparent candidate-ranking signals. It is designed to help recruiters review applications faster—not to replace human judgment.',
    stack: ['Python', 'FastAPI', 'React', 'TypeScript', 'Gemini API', 'Sentence Transformers', 'Pydantic', 'pytest', 'Docker'],
    notes: [
      { label: 'API', text: 'FastAPI REST APIs with Pydantic schema validation.' },
      { label: 'Reliability', text: 'Exponential backoff retries, up to 5 attempts.' },
      { label: 'Speed', text: 'Concurrent thread-pool extraction of resume PDFs.' },
      { label: 'Interface', text: 'React (TypeScript) frontend that scores PDFs against job descriptions.' },
    ],
    shots: [
      { src: '/projects/screener-inputs.webp', alt: 'Resume screener input screen with a job description and uploaded PDF resumes', caption: 'Fig. 03 / Job description and PDF resumes in', w: 1422, h: 768 },
      { src: '/projects/screener-results.webp', alt: 'Resume screener results with ranked candidates and score breakdown', caption: 'Fig. 04 / Ranked candidates and score breakdown', w: 1425, h: 768 },
    ],
    pipeline: [
      { step: '01 PDF input', text: 'Resume + job description' },
      { step: '02 Extraction', text: 'Skills and experience' },
      { step: '03 Scoring', text: '50% skills / 30% semantic / 20% experience' },
      { step: '04 Ranking', text: 'Transparent candidate order' },
    ],
    metrics: [
      { value: '38', label: 'pytest unit tests' },
      { value: '0.90', label: 'Spearman correlation' },
      { value: '94%', label: 'pair accuracy' },
      { value: '~4s', label: 'reported per resume' },
    ],
    caveat: 'Evaluation note: correlation and pair accuracy were measured on 15 synthetic resumes. The bias audit covered 40 resumes (maximum variance 1.34 points). These are small-sample project results, not production-scale benchmarks or proof of fairness.',
    links: { live: 'https://ashishbaddie.github.io/smart-resume-screening/', repo: 'https://github.com/ashishbaddie/smart-resume-screening' },
    study: {
      problem: 'Comparing many resumes with a job description by hand is slow, and the reasons for a ranking are hard to explain.',
      architecture: [
        { label: 'Input', text: 'PDF resumes and a job description sent to the FastAPI backend.' },
        { label: 'Extraction', text: 'Skills and experience extracted from each resume, concurrently in a thread pool.' },
        { label: 'Scoring', text: 'Weighted score: 50% skills, 30% semantic similarity, 20% experience.' },
        { label: 'Ranking', text: 'Candidates ordered by score and shown in the React (TypeScript) interface.' },
      ],
      decisions: [
        'Pydantic schema validation on the FastAPI REST APIs.',
        'Exponential backoff retries, up to 5 attempts, around external calls.',
        'Concurrent thread-pool extraction to process many PDFs at once.',
        'A modular Python application with validated data models and unit tests.',
      ],
      evidence: ['38 pytest unit tests.', '0.90 Spearman rank correlation and 94% pair accuracy on synthetic resumes.', '40-resume bias audit with a maximum variance of 1.34 points.', 'About 4 seconds per resume, as reported in the resume.'],
      limitations: [
        'Correlation and pair accuracy were measured on 15 synthetic resumes.',
        'The bias audit covered 40 resumes only.',
        'The timing is a reported figure, not a benchmark with a documented test setup.',
        'These are project results, not production-scale accuracy or proof of fairness.',
      ],
    },
  },
];
export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
