export interface Metric {
  id: string;
  value: number;
  from: number;
  decimals: number;
  prefix?: string;
  suffix?: string;
  label: string;
  detail: string;
}

/** Only numbers that can be traced to a source belong here. */
export const metrics: Metric[] = [
  { id: 'latency', from: 18, value: 0.5, decimals: 1, suffix: ' s', label: 'QuiZee progress page', detail: 'Down from about 18 seconds through database query optimisation (benchmark: 2,000 students × 10 tests).' },
  { id: 'volunteers', from: 0, value: 50, decimals: 0, prefix: '~', label: 'Student volunteers led', detail: 'As Head of the Database Committee, AIR Cell, IIT Patna.' },
  { id: 'alumni', from: 0, value: 5000, decimals: 0, suffix: '+', label: 'Alumni records', detail: 'Data validation standardised with the AIR Cell volunteer team.' },
  { id: 'faces', from: 0, value: 126, decimals: 0, suffix: 'K', label: 'Face images pseudo-labelled', detail: 'Unsupervised deepfake detection research.' },
  { id: 'leetcode', from: 0, value: 300, decimals: 0, suffix: '+', label: 'LeetCode problems solved', detail: 'Data structures and algorithms practice.' },
  { id: 'codeforces', from: 0, value: 1402, decimals: 0, label: 'Codeforces max rating', detail: 'Specialist rank.' },
  { id: 'cpi', from: 0, value: 8.19, decimals: 2, label: 'Current CPI', detail: 'B.Tech, IIT Patna, 2024–2028.' },
];

export interface Credential {
  title: string;
  issuer: string;
  date?: string;
  href?: string;
  /** What the link opens. */
  linkLabel?: 'Profile' | 'Certificate';
}

export const credentials: Credential[] = [
  { title: 'Winter Hacks 2026, Participant', issuer: 'WeMakeDevs and AWS Builder Center', date: 'Dec 2026', href: 'https://drive.google.com/file/d/1YwtsKMnnJredlMVlfrCGkkLkDhJK_-Pj/view', linkLabel: 'Certificate' },
  { title: 'Amazon ML Summer School', issuer: 'Amazon', date: 'Aug 2026', href: 'https://drive.google.com/file/d/1wzh_gFNpsQLsGBvmI86U4ffsOqcyFpuX/view', linkLabel: 'Certificate' },
  { title: 'Summer Analytics', issuer: 'IIT Guwahati', date: 'Aug 2026', href: 'https://drive.google.com/file/d/1h6PaAm7KAdRIsPErE-thdjvzVlNxHNTv/view', linkLabel: 'Certificate' },
  { title: 'Accenture Innovation Challenge', issuer: 'Advanced to the development round', date: 'Aug 2026' },
  { title: 'Dynamic Programming Camp', issuer: 'AlgoUniversity', date: 'Jun 2026', href: 'https://d3uam8jk4sa4y4.cloudfront.net/static/certificates/Dynamic_Programming_camp/ayush-kumar.png', linkLabel: 'Certificate' },
  { title: 'Google Student Upskilling Launchpad', issuer: 'Google', date: 'Jul 2025', href: 'https://drive.google.com/file/d/1rYgwkn1JJy3h4MvzKxjFSGbuFb9pA0gL/view', linkLabel: 'Certificate' },
  { title: 'Codeforces Specialist', issuer: 'Max rating 1402', href: 'https://codeforces.com/profile/ayushkumar9122006', linkLabel: 'Profile' },
  { title: 'LeetCode', issuer: '300+ problems solved', href: 'https://leetcode.com/u/zerobug_coders/', linkLabel: 'Profile' },
];
