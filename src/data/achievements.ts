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
  { id: 'faces', from: 0, value: 126, decimals: 0, suffix: 'K', label: 'Face images pseudo-labelled', detail: 'Unsupervised deepfake detection research.' },
  { id: 'cpi', from: 0, value: 8.19, decimals: 2, label: 'Current CPI', detail: 'B.Tech, IIT Patna, 2024–2028.' },
];
