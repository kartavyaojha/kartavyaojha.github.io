export type ProjectCategory =
  | 'All'
  | 'SOC & Detection'
  | 'AppSec & Pentesting'
  | 'Security Research'
  | 'Mentorship & Leadership';

export type PreviewVariant =
  | 'soc-simlab'
  | 'appsec-suite'
  | 'vaf-guardian'
  | 'research-paper'
  | 'acs-outreach';

export interface RoleTitle {
  line1: string;
  line2: string;
  full: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  status?: string;
  roleBadge: string;
  organization: string;
  period: string;
  category: Exclude<ProjectCategory, 'All'>;
  summary: string;
  problem: string;
  solution: string;
  outcomes: string[];
  stack: string[];
  previewVariant: PreviewVariant;
  imageUrl?: string;
  links: { label: string; url: string }[];
}

export interface PlaygroundItem {
  title: string;
  kind: 'Article' | 'Lab' | 'Script';
  date: string;
  platform: string;
  summary: string;
  url?: string;
  tags: string[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
  year: string;
  url: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  type: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  skills: string[];
  credential?: string;
}

export interface PortfolioData {
  resumeUrl: string;
  profile: {
    name: string;
    firstName: string;
    lastName: string;
    title: string;
    headlineLine1: string;
    headlineLine2: string;
    currentFocus: string;
    location: string;
    email: string;
    linkedin: string;
    linkedinDisplay: string;
    github: string;
    blog: string;
    resume: string;
    avatar: string;
    heroIntro: string;
  };
  heroTitles: RoleTitle[];
  categories: ProjectCategory[];
  projects: ProjectItem[];
  experience: ExperienceItem[];
  playground: {
    title: string;
    roleBadge: string;
    summary: string;
    items: PlaygroundItem[];
  };
  skillsMarquee: string[];
  about: {
    story: string[];
    stack: string[];
    certifications: CertificationItem[];
    awards: string[];
    hobbiesLine: string;
  };
}

export const PORTFOLIO_DATA: PortfolioData = {
  resumeUrl: '/Kartavya_Resume/index.pdf',
  profile: {
    name: 'Kartavya Ojha',
    firstName: 'Kartavya',
    lastName: 'Ojha',
    title: 'Kartavya Ojha — Security Engineer & Cybersecurity Researcher',
    headlineLine1: 'Cybersecurity Researcher',
    headlineLine2: '& Security Engineer',
    currentFocus: 'Security Engineer & SOC Analyst',
    location: 'Indore, India',
    email: 'kartavya9977@gmail.com',
    linkedin: 'https://linkedin.com/in/kartavya-ojha-564726314',
    linkedinDisplay: 'linkedin.com/in/kartavya-ojha-564726314',
    github: 'https://github.com/kartavyaojha',
    blog: 'https://defencelogic.wordpress.com/',
    resume: '/Kartavya_Resume/index.pdf',
    avatar: '/images/avatar.png',
    heroIntro:
      'I build SOC triage simulations, security testing tools, and threat-detection workflows grounded in real incident response. Previously Technical Projects & Outreach Lead at ACS and Cybersecurity Intern at Albus Security, now studying BCA at Mandsaur University.',
  },
  heroTitles: [
    { line1: 'CYBERSECURITY', line2: 'ANALYST', full: 'CYBERSECURITY ANALYST' },
    { line1: 'SECURITY', line2: 'RESEARCHER', full: 'SECURITY RESEARCHER' },
    { line1: 'SOC', line2: 'ANALYST', full: 'SOC ANALYST' },
    { line1: 'THREAT', line2: 'HUNTER', full: 'THREAT HUNTER' },
    { line1: 'BLUE TEAM', line2: 'DEFENDER', full: 'BLUE TEAM DEFENDER' },
  ],
  categories: [
    'All',
    'SOC & Detection',
    'Security Research',
  ],
  projects: [
    {
      id: 'soc-l1-simlab',
      index: '01',
      title: 'SOC-L1 SimLab v3.0',
      status: 'Released v3.0',
      roleBadge: 'Creator & SOC Engineer',
      organization: 'Open Source',
      period: '2025 – Present',
      category: 'SOC & Detection',
      summary:
        'Open-source, hands-on SOC Level 1 triage lab built with FastAPI, SQLAlchemy 2.0, Alembic, and React/TypeScript—featuring 34 spoiler-free alerts, multi-stage attack campaigns, a searchable SIEM Log Explorer, built-in decoders, and graded handoff notes.',
      problem:
        'Aspiring SOC analysts often rely on theory or multiple-choice quizzes without practicing raw log hunting, decoding obfuscated artifacts, linking multi-stage attacks, or writing real L1-to-L2 escalation notes.',
      solution:
        'Engineered a full-stack triage workbench (FastAPI + SQLAlchemy 2.0 + Alembic + React 19/TypeScript) backed by SQLite/PostgreSQL, 120+ correlated multi-sensor logs with background noise, offline PowerShell/SMTP/IOC decoders, and a 0–100 note-grading rubric.',
      outcomes: [
        'Ships 34 neutral alerts including 2 linked multi-stage campaigns (with an authorized Nessus CHG-ticket false-positive trap).',
        'Provides a searchable SIEM Log Explorer (Windows Security, Sysmon, Firewall, Proxy, Email) and built-in offline Base64/SMTP/IOC decoders.',
        'Grades escalation notes 0–100 on 5W1H evidence criteria, tracks triage speed and accuracy, and supports custom 18-column AI-generated CSV packs.',
      ],
      stack: ['FastAPI', 'React 19', 'TypeScript', 'SQLAlchemy', 'Alembic', 'SOC Operations', 'Incident Response'],
      previewVariant: 'soc-simlab',
      imageUrl: '',
      links: [
        {
          label: 'GitHub Repository',
          url: 'https://github.com/kartavyaojha/SOC-L1-SimLab',
        },
        {
          label: 'Release v3.0.0',
          url: 'https://github.com/kartavyaojha/SOC-L1-SimLab/releases/tag/v3.0.0',
        },
      ],
    },
    {
      id: 'netrashield-soc',
      index: '02',
      title: 'NetraShield SOC',
      status: 'Released',
      roleBadge: 'Creator & Security Engineer',
      organization: 'Open Source',
      period: '2025 – Present',
      category: 'SOC & Detection',
      summary:
        'Offline-capable Blue Team threat triage, telemetry correlation, and governed incident response workbench with ECS normalization, Shannon entropy, Sigma YAML Studio, IsolationForest anomaly scoring, live Syslog 5140, and safe simulated SOAR containment.',
      problem:
        'Learners and small blue teams need an offline-capable workbench that unifies multi-format telemetry ingestion, detection engineering, anomaly scoring, and audited containment without expensive enterprise SIEM licensing.',
      solution:
        'Built a FastAPI + SQLite + React/TypeScript platform with multi-format ECS normalization (Sysmon EVTX/JSON, RFC-5424 Syslog on port 5140, PCAP, CSV/JSONL), Shannon entropy obfuscation detection, hot-reload Sigma YAML Studio, IsolationForest risk scoring, and safe confirmation-gated SOAR playbooks.',
      outcomes: [
        'Normalizes multi-source telemetry into Elastic Common Schema (ECS) and scores risk 0–100 with Sigma + IsolationForest.',
        'Includes live Syslog ingestion over WebSocket, process lineage graphs, and an immutable SQLite audit ledger.',
        'Exports DDE-sanitized CSV, JSON, and ReportLab executive PDF incident reports with hardened security headers.',
      ],
      stack: ['FastAPI', 'React', 'TypeScript', 'Sigma', 'IsolationForest', 'SQLite', 'Syslog'],
      previewVariant: 'appsec-suite',
      imageUrl: '',
      links: [
        {
          label: 'GitHub Repository',
          url: 'https://github.com/kartavyaojha/netrashield-soc',
        },
      ],
    },
    {
      id: 'reducing-soc-burnout',
      index: '03',
      title: 'Reducing SOC Analyst Burnout',
      roleBadge: 'Research Author · ICIECT',
      organization: 'Mandsaur University / ICIECT',
      period: '2025',
      category: 'Security Research',
      summary:
        'Published conference research at ICIECT analyzing alert fatigue, false-positive triage noise, and operational safeguards to keep SOC teams effective.',
      problem:
        'High false-positive volumes and repetitive Level 1 triage overwhelm SOC analysts, slowing response times and driving turnover.',
      solution:
        'Investigated operational bottlenecks across alert prioritization, context enrichment, and workflow ergonomics, synthesizing actionable improvements for modern security operations teams.',
      outcomes: [
        'Accepted and published at the International Conference on Innovative Engineering and Computational Technologies (ICIECT).',
        'Directly informed the triage workflow design inside SOC-L1 SimLab.',
      ],
      stack: ['SOC Operations', 'Alert Fatigue', 'Splunk & SIEM', 'Detection Engineering', 'Research'],
      previewVariant: 'research-paper',
      imageUrl: '',
      links: [
        {
          label: 'Read SOC School Guide',
          url: 'https://defencelogic.wordpress.com/2025/07/31/welcome-to-soc-school-your-cyber-mentors-guide/',
        },
      ],
    },
  ],
  experience: [
    {
      id: 'acs-outreach-lead',
      role: 'Technical Projects & Outreach Lead',
      organization: 'Association For Cyber Security (ACS)',
      type: 'Part-time',
      period: 'Jul 2024 – Jul 2025',
      location: 'Remote',
      summary:
        'Part of the core operations team at the Association for Cyber Security (ACS), contributing to both technical and organizational growth.',
      highlights: [
        'Managed and created cybersecurity-related content for ACS social media platforms.',
        'Led awareness campaigns and community initiatives to engage students and professionals.',
        'Coordinated with interns and project teams to ensure smooth execution of training and development programs.',
        'Assisted in planning and conducting technical sessions, webinars, and team workshops.',
      ],
      skills: ['Cybersecurity', 'Team Leadership', 'Team Management', 'Communication', 'Social Media Management'],
    },
    {
      id: 'acs-project-mentor',
      role: 'Cybersecurity Project Mentor',
      organization: 'Association For Cyber Security (ACS)',
      type: 'Part-time',
      period: 'Jul 2024 – Feb 2025',
      location: 'Remote',
      summary:
        'Mentored Team Guardian under the Association for Cyber Security (ACS) in building a Vulnerability Assessment Framework. Provided guidance on project planning, secure development practices, and implementation of vulnerability scanning modules.',
      highlights: [
        'Guided Team Guardian through planning, architecture, and delivery of the Vulnerability Assessment Framework.',
        'Reviewed secure development practices and vulnerability scanning module implementations.',
      ],
      skills: ['Python', 'Vulnerability Assessment', 'Secure Development', 'Mentorship'],
      credential: 'Certificate of Appreciation',
    },
    {
      id: 'acs-intern',
      role: 'Cyber security intern',
      organization: 'Association For Cyber Security (ACS)',
      type: 'Internship',
      period: 'Jun 2024 – Jul 2024',
      location: 'Remote',
      summary: 'Completed cybersecurity internship with ACS and recognized as an Elite Member.',
      highlights: [],
      skills: ['Cybersecurity'],
      credential: 'Elite Member',
    },
    {
      id: 'albus-security-intern',
      role: 'CyberSecurity Intern',
      organization: 'Albus Security',
      type: 'Internship',
      period: 'Feb 2024 – Sep 2024',
      location: 'Remote',
      summary:
        'Worked closely with a mentor to build and test cybersecurity tools and payloads across isolated test environments.',
      highlights: [
        'Developed a Remote Code Execution (RCE) detector as a web-based tool.',
        'Built and tested brute-force scripts and reverse shell payloads.',
        'Identified and exploited redirection vulnerabilities in test environments.',
        'Fixed logic errors in custom exploit scripts.',
      ],
      skills: ['Python', 'Web Application Security', 'Networking', 'Network Administration', 'SIEM', 'Cybersecurity'],
    },
  ],
  playground: {
    title: 'Playground',
    roleBadge: 'Writeups, Exploit Labs & Splunk',
    summary:
      'DefenceLogic articles, educational exploit prototypes, and Splunk SPL threat-hunting sandboxes built outside client work.',
    items: [
      {
        title: 'How Hackers Use Your Social Media for OSINT and Why It Is an Information Goldmine',
        kind: 'Article',
        date: 'Aug 18, 2025',
        platform: 'DefenceLogic (WordPress)',
        summary:
          'Breaks down how attackers harvest open-source intelligence from Instagram, LinkedIn, and X to craft targeted social engineering—and practical steps to harden your digital footprint.',
        url: 'https://defencelogic.wordpress.com/2025/08/18/how-hackers-use-your-social-media-for-osint-and-why-it-is-an-information-goldmine/',
        tags: ['OSINT', 'OPSEC', 'Social Engineering'],
      },
      {
        title: 'The Journey from CTFs to Google: Real Lessons from a Cybersecurity Pro',
        kind: 'Article',
        date: 'Aug 28, 2025',
        platform: 'DefenceLogic (WordPress)',
        summary:
          'Lessons on how Capture The Flag (CTF) competitions build practical problem-solving habits, resilience, and career momentum in cybersecurity.',
        url: 'https://defencelogic.wordpress.com/2025/08/28/the-journey-from-ctfs-to-google-real-lessons-from-a-cybersecurity-pro/',
        tags: ['CTF', 'Career', 'Red & Blue Team'],
      },
      {
        title: 'Welcome to SOC School: Your Cyber Mentor’s Guide!',
        kind: 'Article',
        date: 'Jul 31, 2025',
        platform: 'DefenceLogic (WordPress)',
        summary:
          'An approachable primer on how Security Operations Centers detect, triage, and contain real-world threats.',
        url: 'https://defencelogic.wordpress.com/2025/07/31/welcome-to-soc-school-your-cyber-mentors-guide/',
        tags: ['SOC', 'Blue Team', 'Incident Triage'],
      },
      {
        title: 'Exploit Development & Detection Lab Notes',
        kind: 'Lab',
        date: '2024 – 2025',
        platform: 'Controlled Lab Environment',
        summary:
          'Python-based exploit proofs of concept (educational keylogger & RCE patterns) built strictly in isolated labs to study signature behavior and craft tighter detections.',
        url: 'https://github.com/kartavyaojha',
        tags: ['Python', 'Exploit Mechanics', 'Detection'],
      },
      {
        title: 'Splunk SPL Threat Hunting & Log Monitoring',
        kind: 'Script',
        date: 'Ongoing',
        platform: 'Splunk Lab',
        summary:
          'Writing SPL queries for authentication anomalies, process-creation telemetry, and alert noise reduction as part of ongoing SOC simulation work.',
        tags: ['Splunk', 'SPL', 'Threat Detection'],
      },
    ],
  },
  skillsMarquee: [
    'Penetration Testing',
    'Splunk & SIEM',
    'Incident Response',
    'Vulnerability Assessment',
    'Python',
    'Go',
    'Burp Suite',
    'Metasploit',
    'Red Team Operations',
    'Threat Detection',
    'Google Cloud Platform',
    'Kubernetes',
    'Docker',
    'Linux Administration',
  ],
  about: {
    story: [
      'I’m currently pursuing my Bachelor of Computer Applications (BCA, 2024–2027) at Mandsaur University, where I stay active in the Cybersecurity Club and published research at ICIECT on reducing SOC analyst burnout.',
      'Across my roles at the Association for Cyber Security (ACS) and Albus Security, I’ve worked on both sides of the security equation—building offensive testing tools like RCE detectors and automation scripts, while mentoring a 13-member team to ship a Vulnerability Assessment Framework.',
      'Right now, I’m focused on sharpening my blue-team engineering craft: building realistic SOC simulations, writing Splunk detection queries, and turning complex security topics into clear walkthroughs on DefenceLogic.',
    ],
    stack: [
      'Python',
      'Go',
      'Splunk (SPL)',
      'Burp Suite',
      'Metasploit',
      'Docker',
      'Kubernetes',
      'Google Cloud Platform',
      'Linux',
    ],
    certifications: [
      {
        title: 'Google Cybersecurity Professional',
        issuer: 'Google',
        year: '2025',
        url: 'https://coursera.org/verify/professional-cert/WZZRLA4CFJOG',
      },
      {
        title: 'Introduction to Splunk',
        issuer: 'Splunk',
        year: '2024',
        url: 'https://www.credly.com/badges/splunk-introduction',
      },
      {
        title: 'Cybersecurity Fundamentals',
        issuer: 'IBM',
        year: '2024',
        url: 'https://www.credly.com/badges/d378d1ee-4523-4f3c-bd41-f1c20dccab04/public_url',
      },
      {
        title: 'Ethical Hacking Essentials',
        issuer: 'EC-Council',
        year: '2023',
        url: 'https://learn.eccouncil.org/certificate/b17f1d33-feba-4a20-ac6f-ebb3fb1e0bb8',
      },
    ],
    awards: [
      'Certificate of Appreciation — ACS (2025)',
      'Certificate of Excellence & LOR — Albus Security (2024)',
    ],
    hobbiesLine:
      'When I’m away from logs and payloads, I’m playing football (former school vice-captain and district winner), solving CTFs, or writing security breakdowns on DefenceLogic.',
  },
};

export function sanitizeUrl(url: unknown, fallback = ''): string {
  if (typeof url !== 'string') return fallback;
  const trimmed = url.trim();
  if (!trimmed) return fallback;
  // Allow clean relative paths starting with single '/' (not '//')
  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) {
    return trimmed;
  }
  try {
    const parsed = new URL(trimmed);
    if (
      parsed.protocol === 'https:' ||
      parsed.protocol === 'http:' ||
      parsed.protocol === 'mailto:'
    ) {
      return trimmed;
    }
  } catch {
    return fallback;
  }
  return fallback;
}

export function mergePortfolioData(raw: Partial<PortfolioData> | null | undefined): PortfolioData {
  if (!raw) return PORTFOLIO_DATA;
  const rawResumeUrl =
    typeof raw.resumeUrl === 'string'
      ? raw.resumeUrl
      : raw.profile?.resume ?? PORTFOLIO_DATA.resumeUrl;
  const resumeUrl = rawResumeUrl.trim() === '' ? '' : sanitizeUrl(rawResumeUrl, '');

  const mergedProfile = { ...PORTFOLIO_DATA.profile, ...(raw.profile ?? {}) };
  mergedProfile.resume = resumeUrl;
  mergedProfile.avatar = sanitizeUrl(mergedProfile.avatar, PORTFOLIO_DATA.profile.avatar);
  mergedProfile.linkedin = sanitizeUrl(mergedProfile.linkedin, PORTFOLIO_DATA.profile.linkedin);
  mergedProfile.github = sanitizeUrl(mergedProfile.github, PORTFOLIO_DATA.profile.github);
  mergedProfile.blog = sanitizeUrl(mergedProfile.blog, PORTFOLIO_DATA.profile.blog);

  const projects = (Array.isArray(raw.projects) ? raw.projects : PORTFOLIO_DATA.projects).map(
    (proj, idx) => ({
      ...proj,
      index: String(idx + 1).padStart(2, '0'),
      imageUrl: sanitizeUrl(proj.imageUrl, ''),
      links: Array.isArray(proj.links)
        ? proj.links
            .map((l) => ({ ...l, url: sanitizeUrl(l.url, '') }))
            .filter((l) => l.url !== '')
        : [],
    })
  );

  const playgroundItems = (
    Array.isArray(raw.playground?.items)
      ? raw.playground.items
      : PORTFOLIO_DATA.playground.items
  ).map((item) => ({
    ...item,
    url: item.url ? sanitizeUrl(item.url, '') : undefined,
  }));

  const certs = (
    Array.isArray(raw.about?.certifications)
      ? raw.about.certifications
      : PORTFOLIO_DATA.about.certifications
  ).map((c) => ({
    ...c,
    url: sanitizeUrl(c.url, '#'),
  }));

  return {
    resumeUrl,
    profile: mergedProfile,
    heroTitles:
      Array.isArray(raw.heroTitles) && raw.heroTitles.length > 0
        ? raw.heroTitles
        : PORTFOLIO_DATA.heroTitles,
    categories:
      Array.isArray(raw.categories) && raw.categories.length > 0
        ? raw.categories
        : PORTFOLIO_DATA.categories,
    projects,
    experience:
      Array.isArray(raw.experience) && raw.experience.length > 0
        ? raw.experience
        : PORTFOLIO_DATA.experience,
    playground: {
      ...PORTFOLIO_DATA.playground,
      ...(raw.playground ?? {}),
      items: playgroundItems,
    },
    skillsMarquee:
      Array.isArray(raw.skillsMarquee) && raw.skillsMarquee.length > 0
        ? raw.skillsMarquee
        : PORTFOLIO_DATA.skillsMarquee,
    about: {
      ...PORTFOLIO_DATA.about,
      ...(raw.about ?? {}),
      story: Array.isArray(raw.about?.story) ? raw.about.story : PORTFOLIO_DATA.about.story,
      stack: Array.isArray(raw.about?.stack) ? raw.about.stack : PORTFOLIO_DATA.about.stack,
      certifications: certs,
      awards: Array.isArray(raw.about?.awards) ? raw.about.awards : PORTFOLIO_DATA.about.awards,
    },
  };
}
