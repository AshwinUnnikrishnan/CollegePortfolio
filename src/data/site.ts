const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');

export function page(path = '') {
  return path ? `${base}${path}/` : base;
}

export const site = {
  name: 'Ashwin Unnikrishnan',
  title: 'GenAI Data Scientist',
  tagline: 'I build production AI systems for enterprise workflows, from LLM agents and document processing to evaluation and monitoring.',
  bio: `I'm a data scientist at USAA with more than six years of experience across software engineering, machine learning, and enterprise AI. My work includes reusable agent frameworks, natural-language analytics, and evaluation systems that help teams understand how models behave in production.

I started in software engineering at Qualcomm, where I led a team building test automation and data pipelines. After completing my master's in AI at Northeastern, I worked on computer vision and retrieval-augmented generation before joining USAA. I look at the business objective, operating costs, and failure modes when deciding whether to use an LLM, a traditional model, or a simpler workflow.`,
  whyHireMe: 'I bring software engineering and applied AI experience to teams shipping systems in regulated environments. At USAA, I have built agent frameworks, LLM evaluation, and monitoring for enterprise workflows, and worked with Engineering, Legal, Compliance, and Model Operations to prepare systems for production and handoff.',
  teamValue: [
    'Clarify who needs the system, how to measure success, and which failures need human review.',
    'Make evaluations reproducible across model versions, vendors, and prompts.',
    'Design for production monitoring, governance, and operational handoff.',
  ],
  beyondWork: 'Outside work I enjoy trekking and exploring new places.',
  focus: 'Agent orchestration, LLM evaluation, document intelligence, and responsible AI',
  resumeUrl: page('resume'),
  formEndpoint: 'https://formsubmit.co/3f272500a4cd189cbe16187ff6c039a2',
  github: 'https://github.com/AshwinUnnikrishnan',
  linkedin: 'https://www.linkedin.com/in/ashwin-unnikrishnan/',
  email: 'ashwinunnikrishnan32@gmail.com',
  url: new URL(base, import.meta.env.SITE).href,
};

export const navLinks = [
  { label: 'Home', href: page() },
  { label: 'Experience', href: page('experience') },
  { label: 'Projects', href: page('projects') },
  { label: 'Skills', href: page('skills') },
  { label: 'Education', href: page('education') },
  { label: 'Internship Portfolio', href: page('internship/personal-bio'), sectionPath: page('internship') },
  { label: 'Weekly Journal', href: page('weekly-journal') },
  { label: 'About', href: page('about') },
  { label: 'Contact', href: page('contact') },
];
