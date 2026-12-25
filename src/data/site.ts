export const site = {
  name: 'Ayush Kumar',
  role: 'Aspiring AI Engineer | Software Developer | IIT Patna',
  description:
    'I build intelligent systems, scalable applications, and technology-driven products that solve real-world problems.',
  /** Clearing this hides the email button and copy action. */
  email: 'ayushkumar9122006@gmail.com',
  /** Replace public/resume.pdf with your own résumé (same file name). */
  resume: { href: '/resume.pdf', fileName: 'Ayush-Kumar-Resume.pdf' },
  github: { user: 'ayushkumar9122006', url: 'https://github.com/ayushkumar9122006' },
  linkedin: 'https://www.linkedin.com/in/ayushkumar-iitp',
} as const;

export const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
] as const;
