// Every fact on the page lives here. Sources: resume.pdf, the live sites,
// and the Figma files Raunak supplied. Nothing below is invented.

export const contact = {
  email: 'rsworks.in@gmail.com',
  linkedin: 'https://linkedin.com/in/raunak-shukla',
  github: 'https://github.com/astatineRS',
  behance: 'https://behance.net/raunakshukla2',
  resume: '/resume.pdf',
};

export const syinq = {
  site: 'https://syinq.com',
  appStore: 'https://apps.apple.com/in/app/syinq/id6755780778',
  playStore: 'https://play.google.com/store/apps/details?id=com.rasync.sync',
  screens: [
    { src: '/work/syinq/01_plan.jpg', caption: 'Plan a regular commute once' },
    { src: '/work/syinq/02_verify.jpg', caption: 'Verify with a campus email' },
    { src: '/work/syinq/03_role.jpg', caption: 'Choose to drive or ride' },
    { src: '/work/syinq/04_matching.jpg', caption: 'Matching starts before you search' },
    { src: '/work/syinq/05_profile.jpg', caption: 'A profile people can trust' },
    { src: '/work/syinq/06_vehicle.jpg', caption: 'Hosts add a verified vehicle' },
    { src: '/work/syinq/07_seats.jpg', caption: 'Offer the seats you have' },
    { src: '/work/syinq/08_upi.jpg', caption: 'Payouts straight to UPI' },
  ],
  trust: [
    'University verification',
    'Driver and vehicle verification',
    'OTP-based Proof-of-Pool',
    'SOS and live tracking',
    'Ratings and ride accountability',
  ],
  lifecycle: ['Discovery and matching', 'No-match watchlists', 'Fare logic and requests', 'Boarding and live trips', 'Completion and feedback'],
  owned: [
    'Product strategy and UX',
    'Leading a lean team across engineering, design and marketing',
    'Fundraising, grants and accelerators',
    'University outreach and partnerships',
    'Compliance, legal and company operations',
  ],
};

export type CaseFile = {
  id: string;
  client: string;
  title: string;
  summary: string;
  role: string;
  scope: string[];
  status: string;
  href?: string;
};

export const cases: Record<string, CaseFile> = {
  freekey: {
    id: 'freekey',
    client: 'Freekey AI',
    title: 'An AI learning platform that sells to teachers, not just students',
    summary:
      'Marketing site for Freekey, whose Teachers’ Co-Pilot builds lessons and tests while AI Mentor guides each student. Designed in Figma, then built and shipped.',
    role: 'Design and build',
    scope: ['Landing page', 'Product pages', 'Responsive build'],
    status: 'Live',
    href: 'https://freekey.ai',
  },
  jjl: {
    id: 'jjl',
    client: 'Jhunjhunwala Legal',
    title: 'A law firm site that respects Bar Council rules',
    summary:
      'Website for a business law practice. Visitors confirm the Bar Council disclaimer first, then move through expertise, people and careers in a calm, serif-led layout.',
    role: 'Design and build',
    scope: ['Website', 'Disclaimer flow', 'Mobile layouts'],
    status: 'Live',
    href: 'https://www.jhunjhunwalalegal.com',
  },
  tattva: {
    id: 'tattva',
    client: '3Tattava',
    title: 'Performance Ayurveda, from stick pack to storefront',
    summary:
      'Brand work for an Ayurveda supplement company: a full design system, the storefront pages, and packaging for Shahjeet honey shilajit sticks.',
    role: 'Brand, packaging and web design',
    scope: ['Design system', 'Storefront', 'Packaging'],
    status: 'Designed',
  },
  salon: {
    id: 'salon',
    client: 'SalonMate',
    title: 'Booking a haircut without a phone call',
    summary:
      'A salon booking product: find a salon nearby, pick a stylist and a slot, pay, done. Over 60 iOS screens plus a web dashboard, built on one design system.',
    role: 'Product and UI design',
    scope: ['iOS app', 'Web dashboard', 'Design system'],
    status: 'Designed',
  },
  news: {
    id: 'news',
    client: 'Daily Dose of Reality',
    title: 'A news brand, its site and its reading view',
    summary: 'Logo set for a news channel, a responsive news home, and a focused article view built for long reads on a phone.',
    role: 'Identity and UI design',
    scope: ['Logo', 'News website', 'Mobile layouts'],
    status: 'Designed',
  },
  village: {
    id: 'village',
    client: 'Village Angel',
    title: 'A credit card that looks worth carrying',
    summary: 'Card design for a zero-interest EMI product: crown mark, gold front, functional back with signature panel and support details.',
    role: 'Identity and card design',
    scope: ['Logo', 'Card front and back'],
    status: 'Designed',
  },
};

export const agentPipeline = [
  { step: 'Brief', detail: 'I write the goal, audience and hook. An agent turns it into a shot list.' },
  { step: 'Research', detail: 'Agents pull references and learn the style from videos I already like.' },
  { step: 'Script', detail: 'Drafted with Claude or GPT, then cut by me until it sounds like me.' },
  { step: 'Edit', detail: 'Claude Code drives FFmpeg, HyperFrames and Remotion to cut and animate.' },
  { step: 'Caption', detail: 'Whisper transcribes, captions are timed and styled automatically.' },
  { step: 'Review', detail: 'A vision model watches the cut and flags pacing and sync problems.' },
  { step: 'Ship', detail: 'Exports land sized for each platform. I approve before anything goes out.' },
];

export const agentStack = ['Anthropic Claude', 'OpenAI GPT', 'Google DeepMind Gemini', 'Claude Code', 'Cursor', 'GitHub Copilot', 'n8n', 'Notion'];

export const experience = [
  {
    when: '2024 to now',
    role: 'Co-Founder and CEO',
    org: 'SYINQ, Rasync Global Solutions Pvt Ltd',
    note: 'Took SYINQ from problem discovery to a live app on iOS and Android.',
  },
  {
    when: 'Ongoing',
    role: 'Freelance product and web designer',
    org: 'Freekey AI, Jhunjhunwala Legal, 3Tattava and others',
    note: 'Brand, UI and websites, designed in Figma and shipped.',
  },
  {
    when: '2024',
    role: 'Founding member, product and design',
    org: 'CrownCast',
    note: 'Creator monetisation platform. Led product and design across mobile and web.',
  },
  {
    when: 'Sep to Dec 2023',
    role: 'Cybersecurity research intern',
    org: 'SecureNet Innovations',
    note: 'Penetration testing, vulnerability assessments and network audits.',
  },
];

export const milestones = [
  { year: '2024', text: 'Incorporated Rasync Global Solutions and formalised SYINQ.' },
  { year: '2024', text: 'Represented SYINQ at Bennovate 3.0: startup showcase, Spark Tank and internship fair.' },
  { year: '2025', text: 'Graduated, launched SYINQ on iOS and Android, received the Vice Chancellor Silver Medal.' },
  { year: '2025', text: 'Showcased SYINQ at the UP International Trade Show through Bennett Hatchery.' },
  { year: '2026', text: 'Shortlisted for IIT Kanpur AIIDE Cohort 5. Talks with Transsion leadership on emerging-market scale.' },
  { year: '2026', text: 'Moved my work onto AI agents, automation and orchestration across OpenAI, Anthropic and Google DeepMind models.' },
];

export const recognition = [
  { title: 'Vice Chancellor Silver Medal', detail: 'Innovation and Entrepreneurship, Bennett University, 2025' },
  { title: 'IIT Kanpur AIIDE Cohort 5', detail: 'SYINQ shortlisted, 2026' },
  { title: 'PW School of Startups', detail: 'Bennett-nominated; pitched SYINQ, 2025' },
  { title: 'Bennovate E-Summit', detail: 'Co-convener, 2022 to 2024' },
  { title: 'Campus design lead', detail: 'BU Sports Committee, Silhouette, Alan Turing Club; Mood Indigo operations at IIT Bombay' },
];

export const certifications = [
  { title: 'Certified Network Defender', issuer: 'EC-Council' },
  { title: 'AWS Academy Graduate, Cloud Foundations', issuer: 'AWS', href: 'https://www.credly.com/badges/c5787e84-11ee-4456-8173-3113fb6329d9/linked_in' },
  { title: 'AWS Cloud Quest: Cloud Practitioner', issuer: 'AWS', href: 'https://www.credly.com/badges/45b0188b-24aa-45d6-ab35-ba87fc5cef7c/linked_in' },
  { title: 'Career Edge, Young Professional', issuer: 'TCS iON' },
  { title: 'Improving Deep Neural Networks', issuer: 'DeepLearning.AI' },
];
