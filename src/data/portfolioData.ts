export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: string;
  subtitle: string;
  period: string;
  status: string;
  description: string;
  architectureNotes: string[];
  techStack: string[];
  githubUrl?: string;
  liveUrl?: string;
  image?: string;
}

export interface RepositoryItem {
  title: string;
  date: string;
  tech: string;
  description: string;
  githubUrl: string;
  highlights?: string[];
}

export interface CredentialItem {
  title: string;
  type: 'Internship' | 'CTF' | 'Hackathon' | 'Bootcamp';
  issuer: string;
  date: string;
  credentialId?: string;
  verifyUrl?: string;
  pdfUrl?: string;
}

export interface TimelineItem {
  step: string;
  category: string;
  period: string;
  title: string;
  organization: string;
  description: string;
  highlights: string[];
  credentialId?: string;
}

export interface SkillModule {
  name: string;
  tag: string;
  category: 'Cybersecurity' | 'Tools' | 'Code';
  summary: string;
}

export interface PageMeta {
  pageNumber: number;
  id: string;
  code: string;
  title: string;
  subtitle: string;
}

export const PAGE_DIRECTORY: PageMeta[] = [
  { pageNumber: 1, id: 'page-01', code: '01', title: 'Cover & Hero', subtitle: 'Identity & Blink Portrait' },
  { pageNumber: 2, id: 'page-02', code: '02', title: 'Identity & Terminal', subtitle: 'Beyond The Code & Kali CLI' },
  { pageNumber: 3, id: 'page-03', code: '03', title: 'Selected Projects', subtitle: 'Primary 3-Card Showcase' },
  { pageNumber: 4, id: 'page-04', code: '04', title: 'CyberForge Academy', subtitle: 'Case Study 01 // HACKERLAB' },
  { pageNumber: 5, id: 'page-05', code: '05', title: 'MEMOCHECK', subtitle: 'Case Study 02 // Solidity & IPFS' },
  { pageNumber: 6, id: 'page-06', code: '06', title: 'APE Pentest Engine', subtitle: 'Case Study 03 // Kali Automation' },
  { pageNumber: 7, id: 'page-07', code: '07', title: 'Private R&D Builds', subtitle: 'CivicShield AI · CYBROX · ShadowChat' },
  { pageNumber: 8, id: 'page-08', code: '08', title: 'Offensive Repos', subtitle: 'Vanguard · Admin Panel · Scanner' },
  { pageNumber: 9, id: 'page-09', code: '09', title: 'Defensive & Lab Repos', subtitle: 'ML Phishing · Spider CTF · Sandbox' },
  { pageNumber: 10, id: 'page-10', code: '10', title: 'Security Domains', subtitle: '6 Offensive & Defensive Modules' },
  { pageNumber: 11, id: 'page-11', code: '11', title: 'Operator Toolbox', subtitle: '8 Security Assessment Tools' },
  { pageNumber: 12, id: 'page-12', code: '12', title: 'Code & Systems', subtitle: '7 Programming Languages' },
  { pageNumber: 13, id: 'page-13', code: '13', title: 'Process & Quote', subtitle: 'Work Process & Crimson Manifesto' },
  { pageNumber: 14, id: 'page-14', code: '14', title: 'Internships', subtitle: 'Thiranex Cyber & Corizo IIT Bombay' },
  { pageNumber: 15, id: 'page-15', code: '15', title: 'CTF Competitions', subtitle: 'Mission Exploit 2.0 & Null Origin' },
  { pageNumber: 16, id: 'page-16', code: '16', title: 'Hackathon Archive', subtitle: 'CTRL FREAK · AI4SDG · SIH · Adobe' },
  { pageNumber: 17, id: 'page-17', code: '17', title: 'Journey Timeline', subtitle: '9 Milestones (2025 – 2026)' },
  { pageNumber: 18, id: 'page-18', code: '18', title: 'Credentials Vault', subtitle: '12 Verified Certificates' },
  { pageNumber: 19, id: 'page-19', code: '19', title: 'Collaboration & Form', subtitle: 'Engagement Scope & Direct Inquiry' },
  { pageNumber: 20, id: 'page-20', code: '20', title: 'Direct Uplink', subtitle: 'Let’s Work Together Footer' },
];

export const portfolioData = {
  person: {
    firstName: 'DURGESH',
    lastName: 'GAIKWAD',
    fullName: 'Durgesh Amol Gaikwad',
    signature: 'Durgesh',
    handle: 'DURGESH.SEC',
    topLeftTags: ['CYBERSECURITY', 'ETHICAL HACKER'],
    topRightStatus: 'OPEN TO COLLABORATIONS',
    heroSubtitle: ['CYBERSECURITY &', 'ETHICAL HACKER'],
    heroBio:
      'I am Durgesh Amol Gaikwad, a cybersecurity student and ethical hacker passionate about penetration testing, network security, and building innovative digital experiences. Focused on exploring vulnerabilities and developing practical solutions to real-world security challenges.',
    extendedBio:
      'I enjoy exploring vulnerabilities, understanding how systems work under the hood, and developing practical solutions to real-world security challenges—bridging offensive security research with resilient full-stack engineering.',
    institution: 'Sanjivani University (SCE), Kopargaon',
    primaryFocus: 'Offensive Security · AppSec · Full-Stack Engineering',
    availabilityBadge: 'NASHIK, INDIA · WORLDWIDE',
    floatingCallout: 'Securing systems and building resilient digital experiences.',
    portraitSrc: '/assets/portrait-hero.png',
    portraitBlinkSrc: '/assets/portrait-hero-blink.png',
    footerMockupSrc: '/assets/footer-studio.jpg',
  },
  coreDomains: [
    'Ethical Hacking',
    'Penetration Testing',
    'Network Security',
    'OWASP Top 10',
    'OSINT',
    'Digital Forensics',
    'Threat Analysis',
    'Smart Contract Integrity',
    'Zero-Trust Auth',
    'CTF Exploitation',
  ],
  terminalTabs: [
    {
      cmd: '$ whoami',
      prompt: 'durgesh@kali-sec:~',
      lines: [
        'Durgesh Amol Gaikwad',
        'Cybersecurity Student | Ethical Hacker | Developer',
        'Institution: Sanjivani University (SCE), Kopargaon',
        'Base: Nashik, Maharashtra, India',
      ],
    },
    {
      cmd: '$ focus --security',
      prompt: 'durgesh@kali-sec:~',
      lines: [
        'Domains: Penetration Testing · Web Sec · Network Sec · OSINT',
        'Toolbox: Kali Linux · Burp Suite · Nmap · Wireshark · Metasploit',
        'Flagship: CyberForge Academy · MEMOCHECK · APE Pentest Engine',
        'Status: Open to internships & security collaborations',
      ],
    },
    {
      cmd: '$ github --verified',
      prompt: 'durgesh@kali-sec:~',
      lines: [
        'Handle: github.com/H-A-C-K-design',
        'Public Repositories: 31 active repos (since Jul 2025)',
        'Recent: BLOCKCHAIN- (MEMOCHECK), HACKERLAB, CAPSTONENPC',
        'Credentials: 12 verified certificates mounted',
      ],
    },
  ],
  stats: [
    { value: '31+', label: ['PUBLIC', 'REPOSITORIES'] },
    { value: '12+', label: ['VERIFIED', 'CREDENTIALS'] },
    { value: '8+', label: ['HACKATHONS', '& CTFS'] },
  ],
  selectedProjects: [
    {
      id: 'cyberforge',
      index: '01',
      title: 'CYBERFORGE ACADEMY',
      category: 'CYBERSECURITY EDTECH PLATFORM',
      subtitle: 'Ethical Hacking & Cybersecurity Education Platform',
      period: '2026',
      status: 'Public Repository',
      description:
        'A full-stack two-sided cybersecurity education platform connecting instructors running live classrooms and recorded labs with enrolled students.',
      architectureNotes: [
        'Argon2id password hashing with rotating httpOnly JWT sessions and RBAC route guards',
        'LiveKit WebRTC live classrooms synced with Socket.IO realtime attendance & chat',
        'Cloudflare R2 signed 15-minute video playback URLs with dynamic anti-piracy student watermarks',
        'Razorpay Subscriptions & Razorpay Route payouts with immutable ledger auditing',
      ],
      techStack: [
        'React 18',
        'TypeScript',
        'Tailwind CSS',
        'Node.js',
        'Express',
        'Prisma ORM',
        'PostgreSQL',
        'LiveKit',
        'Cloudflare R2',
        'Socket.IO',
      ],
      githubUrl: 'https://github.com/H-A-C-K-design/HACKERLAB',
      image: '/assets/project-cyberforge.jpg',
    },
    {
      id: 'memocheck',
      index: '02',
      title: 'MEMOCHECK',
      category: 'BLOCKCHAIN CREDENTIAL VERIFICATION',
      subtitle: 'Decentralized Academic Certificate Verification',
      period: '2026',
      status: 'Live & Open Source',
      description:
        'Tamper-evident academic credential verification combining EVM Solidity smart contracts, exact SHA-256 PDF byte digests, and IPFS anchoring.',
      architectureNotes: [
        'Byte-level SHA-256 digest computation ensures any single-byte PDF edit fails verification',
        'Zero student PII stored on-chain — records only Certificate ID, 32-byte hash, issuer, and timestamp',
        'Real-time verification states (VALID, INVALID, REVOKED, UNABLE TO VERIFY) backed by Cloud Firestore & EVM RPC',
        'Zero mock hashes or simulated metrics — strict dependency and configuration validation',
      ],
      techStack: [
        'Next.js 14',
        'TypeScript',
        'Solidity (EVM)',
        'viem',
        'IPFS',
        'SHA-256',
        'Firebase',
        'Cloud Firestore',
        'Tailwind CSS',
      ],
      githubUrl: 'https://github.com/H-A-C-K-design/BLOCKCHAIN-',
      liveUrl: 'https://blockchain-seven-blush.vercel.app/',
      image: '/assets/project-memocheck.jpg',
    },
    {
      id: 'ape-pentest',
      index: '03',
      title: 'APE PENTEST ENGINE',
      category: 'AUTOMATED PENETRATION TESTING',
      subtitle: 'Authorized Kali Linux Pentest Lifecycle Automation',
      period: 'Sep 2026',
      status: 'Public Repository',
      description:
        'End-to-end authorized Kali Linux penetration testing lifecycle automation from target reconnaissance to structured vulnerability reporting.',
      architectureNotes: [
        'Orchestrates automated target reconnaissance, service enumeration, and surface mapping workflows',
        'Built specifically for authorized Kali Linux operator environments and reproducible lab assessments',
        'Generates clean structured pentest reports linking findings to actionable remediation steps',
      ],
      techStack: ['Python', 'Kali Linux', 'Nmap', 'Reconnaissance', 'Automation'],
      githubUrl: 'https://github.com/H-A-C-K-design/PENETRATION-TOOL',
      image: '/assets/project-ape.jpg',
    },
  ] as ProjectItem[],
  additionalFeaturedProjects: [
    {
      id: 'civicshield',
      index: '04',
      title: 'CIVICSHIELD AI',
      category: 'AI / CIVIC SECURITY',
      subtitle: 'AI-Assisted Civic Threat & Safety Intelligence',
      period: 'Active Build',
      status: 'In Development · Private',
      description:
        'An AI-assisted civic safety and threat-awareness concept currently in active private development. Source repository and deployment links will be published upon public release.',
      architectureNotes: [
        'Currently in active private development — public architecture write-up and repository pending release',
        'Focused on real-time signal triage and responsible public-interest threat alerting workflows',
        'No unverified completion metrics or placeholder endpoints exposed prior to repository publication',
      ],
      techStack: ['TypeScript', 'React', 'AI Pipelines', 'Security Architecture'],
    },
    {
      id: 'cybrox',
      index: '05',
      title: 'CYBROX',
      category: 'SECURITY TOOLING',
      subtitle: 'Modular Cybersecurity & Defensive Automation Suite',
      period: 'Active Build',
      status: 'In Development · Private',
      description:
        'A modular security engineering toolkit currently in active private development, uniting reconnaissance orchestration and defensive analysis utilities.',
      architectureNotes: [
        'Currently in active private development — source repository remains private during build hardening',
        'Designed around modular operator workflows and reproducible defensive telemetry checks',
        'Public release and verified documentation will be linked once stabilization is complete',
      ],
      techStack: ['Python', 'TypeScript', 'Security Automation', 'Network Diagnostics'],
    },
    {
      id: 'shadowchat',
      index: '06',
      title: 'SHADOWCHAT',
      category: 'APPLIED CRYPTOGRAPHY / PRIVACY',
      subtitle: 'Privacy-First Encrypted Messaging Architecture',
      period: 'Active Build',
      status: 'In Development · Private',
      description:
        'An ephemeral, privacy-oriented messaging prototype in active private development exploring client-side encryption and minimal metadata retention.',
      architectureNotes: [
        'Currently in active private development — cryptographic review and repository cleanup in progress',
        'Focused on browser-native encryption primitives and ephemeral session boundaries',
        'Live deployment and source code withheld until security verification completes',
      ],
      techStack: ['TypeScript', 'Web Crypto API', 'E2E Encryption', 'Realtime Transport'],
    },
  ] as ProjectItem[],
  publicRepositories: [
    {
      title: 'Vanguard Bug Bounty Platform',
      date: 'Aug 2026',
      tech: 'TypeScript / Next.js / Prisma',
      description:
        '30 seeded security labs across 11 categories with bcryptjs auth, rate-limited flag checks, and atomic points ledger.',
      githubUrl: 'https://github.com/H-A-C-K-design/BUGBOUNTY',
      highlights: ['30 Seeded Labs · 11 Categories', 'bcryptjs Auth & Rate-Limited Flag Checks', 'Atomic Points Ledger'],
    },
    {
      title: 'HackerLab Superadmin Control Panel',
      date: 'Sep 2026',
      tech: 'TypeScript / Next.js / JOSE',
      description:
        'Root admin panel featuring Email OTP 2FA, JOSE JWT cookies, CTF administration, and audit logging.',
      githubUrl: 'https://github.com/H-A-C-K-design/PANEL',
      highlights: ['Email OTP Two-Factor Auth', 'JOSE JWT Cookie Sessions', 'Full Audit Trail & CTF Admin'],
    },
    {
      title: 'Web & Network Vulnerability Scanner',
      date: 'Jul 2026',
      tech: 'Python',
      description:
        'Automates open port checks, outdated software fingerprinting, and weak configuration discovery.',
      githubUrl: 'https://github.com/H-A-C-K-design/Vulnerability-Scanner',
      highlights: ['Automated Port Enumeration', 'Service Version Fingerprinting', 'Weak Config Detection'],
    },
    {
      title: 'ML Phishing Email Detector',
      date: 'Jul 2026',
      tech: 'Python',
      description:
        'Machine learning classifier built to evaluate and flag phishing vs. legitimate emails.',
      githubUrl: 'https://github.com/H-A-C-K-design/PHISHING_MAIL_SCANNER',
      highlights: ['Supervised ML Classification', 'Header & Content Pattern Signals', 'Automated Risk Flagging'],
    },
    {
      title: 'Spider Web CTF Challenge',
      date: 'Aug 2026',
      tech: 'JavaScript / Docker',
      description:
        'Multi-stage Web Exploitation CTF combining DOM puzzles, binary API decoding, cookies, and dynamic flag recovery.',
      githubUrl: 'https://github.com/H-A-C-K-design/BRAND_NEW_DAY_CHALLANGE',
      highlights: ['Multi-Stage Web Exploitation', 'Binary API & Cookie Analysis', 'Containerized via Docker'],
    },
    {
      title: 'Isolated Malware Analysis Lab',
      date: 'Oct 2026',
      tech: 'Shell / VirtualBox',
      description:
        'Air-gapped Kali Linux 2026.2 VirtualBox practical documenting network isolation, SHA-256 verification, and snapshot restoration.',
      githubUrl: 'https://github.com/H-A-C-K-design/CAPSTONENPC',
      highlights: ['Air-Gapped Kali 2026.2 VM', 'SHA-256 Sample Hashing', 'Clean Snapshot Restoration'],
    },
    {
      title: '2FA Session Auth System',
      date: 'Jul 2026',
      tech: 'JavaScript',
      description:
        'Credential validation with session auth and optional QR-based Two-Factor Authentication via Speakeasy.',
      githubUrl: 'https://github.com/H-A-C-K-design/Secure-Login-System',
      highlights: ['Session Credential Validation', 'QR TOTP via Speakeasy', 'Hardened Auth Flow'],
    },
  ] as RepositoryItem[],
  educationAndInternships: [
    {
      title: 'Cybersecurity & Engineering Studies',
      subtitle: 'Sanjivani University (SCE), Kopargaon',
      period: 'ACADEMIC BASE',
    },
    {
      title: 'Cyber Security Internship',
      subtitle: 'Thiranex · ID: THX-JUL0126-515',
      period: 'JUL 2026',
    },
  ],
  internshipsDetailed: [
    {
      role: 'Cyber Security Intern',
      organization: 'Thiranex (MSME Registered)',
      period: '01 Jul – 31 Jul 2026',
      credentialId: 'THX-JUL0126-515',
      pdfUrl: 'https://portfolio-kohl-delta-0nqqag4qzh.vercel.app/assets/certificates/cer7.pdf',
      summary:
        'Completed dedicated Cyber Security internship applying offensive & defensive methodology, automated vulnerability scanning, phishing email classification, and authentication hardening.',
      deliverables: [
        'Built Web & Network Vulnerability Scanner in Python',
        'Developed ML Phishing Email Detector & 2FA Session Auth System',
        'Documented findings with reproducible defensive remediation steps',
      ],
    },
    {
      role: 'Cloud Computing Intern',
      organization: 'Corizo × IIT Bombay Mood Indigo',
      period: '06 Apr – 06 May 2026',
      credentialId: 'CRZ070392',
      pdfUrl: 'https://portfolio-kohl-delta-0nqqag4qzh.vercel.app/assets/certificates/cer11.pdf',
      summary:
        'Completed hands-on Cloud Computing internship covering cloud architecture patterns, deployment pipelines, access boundaries, and resilient infrastructure fundamentals.',
      deliverables: [
        'Designed scalable cloud deployment workflows & storage patterns',
        'Applied infrastructure security & least-privilege configuration hygiene',
        'Verified completion credential issued under Dice ID CRZ070392',
      ],
    },
  ],
  skillsHighlight: [
    'PENETRATION TESTING',
    'ETHICAL HACKING',
    'KALI LINUX',
    'BURP SUITE',
    'NMAP',
    'WIRESHARK',
    'METASPLOIT',
    'OWASP TOP 10',
    'PYTHON',
    'JAVASCRIPT',
    'DOCKER',
    'DIGITAL FORENSICS',
  ],
  fullSkillArsenal: [
    { name: 'Penetration Testing', tag: 'RED TEAM', category: 'Cybersecurity', summary: 'End-to-end reconnaissance, attack-surface enumeration, and controlled vulnerability validation.' },
    { name: 'Web Security', tag: 'APPSEC', category: 'Cybersecurity', summary: 'Auth flows, session integrity, input sanitization, CSP policies, and exploit path discovery.' },
    { name: 'Network Security', tag: 'NETSEC', category: 'Cybersecurity', summary: 'Port enumeration, packet capture review, isolated sandbox labs, and traffic anomaly checks.' },
    { name: 'OSINT', tag: 'RECON', category: 'Cybersecurity', summary: 'Public footprint mapping, domain metadata investigation, and target intelligence correlation.' },
    { name: 'Digital Forensics', tag: 'FORENSICS', category: 'Cybersecurity', summary: 'SHA-256 evidence hashing, log inspection, isolated VM snapshots, and trace verification.' },
    { name: 'OWASP Top 10', tag: 'STANDARD', category: 'Cybersecurity', summary: 'Identifying broken access controls, injection vectors, cryptographic failures, and SSRF.' },
    { name: 'Kali Linux', tag: 'OS / LAB', category: 'Tools', summary: 'Primary assessment environment & isolated VirtualBox lab baseline for security research.' },
    { name: 'Burp Suite', tag: 'PROXY', category: 'Tools', summary: 'Intercepting web requests, inspecting cookie/header handling, and testing API endpoints.' },
    { name: 'Nmap', tag: 'SCANNER', category: 'Tools', summary: 'Service fingerprinting, port state analysis, and network topology diagnostics.' },
    { name: 'Wireshark', tag: 'PCAP', category: 'Tools', summary: 'Deep protocol dissection and TCP/HTTP session payload inspection in controlled labs.' },
    { name: 'Metasploit', tag: 'FRAMEWORK', category: 'Tools', summary: 'Authorized vulnerability verification workflows inside local testing sandboxes and CTFs.' },
    { name: 'Nessus', tag: 'AUDIT', category: 'Tools', summary: 'Configuration auditing, outdated service detection, and posture triage reporting.' },
    { name: 'Docker', tag: 'CONTAINERS', category: 'Tools', summary: 'Reproducible CTF challenges, sandboxed PostgreSQL/app environments, and container hardening.' },
    { name: 'Git & GitHub', tag: 'SCM', category: 'Tools', summary: '31+ public repositories documenting security scanners, CTF labs, and production platforms.' },
    { name: 'Python', tag: 'PRIMARY', category: 'Code', summary: 'Built vulnerability scanners, network mappers, ML phishing detectors, and CTF exploit scripts.' },
    { name: 'JavaScript', tag: 'FULL-STACK', category: 'Code', summary: 'Interactive web architectures, authentication APIs, and browser-side cryptography tooling.' },
    { name: 'Java', tag: 'JVM', category: 'Code', summary: 'Structured backend algorithms, strong typing, and enterprise software engineering.' },
    { name: 'C', tag: 'SYSTEMS', category: 'Code', summary: 'Understanding pointers, memory layout, binary execution, and systems fundamentals.' },
    { name: 'C++', tag: 'SYSTEMS', category: 'Code', summary: 'Algorithmic problem solving, structured data modeling, and compiled utilities.' },
    { name: 'PHP', tag: 'BACKEND', category: 'Code', summary: 'Server form handlers, backend request validation, and legacy web vulnerability auditing.' },
    { name: 'SQL', tag: 'DATABASE', category: 'Code', summary: 'Parameterized query design, schema modeling, and SQL injection prevention patterns.' },
  ] as SkillModule[],
  credentials: [
    {
      title: 'Cyber Security Internship — Certificate of Achievement',
      type: 'Internship',
      issuer: 'Thiranex (MSME Registered)',
      date: '01 Jul – 31 Jul 2026',
      credentialId: 'THX-JUL0126-515',
      pdfUrl: 'https://portfolio-kohl-delta-0nqqag4qzh.vercel.app/assets/certificates/cer7.pdf',
    },
    {
      title: 'Mission Exploit 2.0 — State Edition (Top Performing Team)',
      type: 'CTF',
      issuer: 'Dept. of Cyber Security & CSBC, Sanjivani University',
      date: '2026',
      credentialId: 'CSBC-6YL5R8',
      verifyUrl: 'https://csbc.sanjivaniuniversity.com/#verify-certificate',
      pdfUrl: 'https://portfolio-kohl-delta-0nqqag4qzh.vercel.app/assets/certificates/cer10.pdf',
    },
    {
      title: 'NULL ORIGIN CTF 2026 — 24-Hour International CTF',
      type: 'CTF',
      issuer: 'CyberHX (with INE, OffSec, Unstop)',
      date: '19 September 2026',
      credentialId: 'NO-2026-6C8BCC',
      verifyUrl: 'https://creds.cyberhx.com/',
    },
    {
      title: 'Cloud Computing Internship',
      type: 'Internship',
      issuer: 'Corizo × IIT Bombay Mood Indigo',
      date: '06 Apr – 06 May 2026',
      credentialId: 'CRZ070392',
      pdfUrl: 'https://portfolio-kohl-delta-0nqqag4qzh.vercel.app/assets/certificates/cer11.pdf',
    },
    {
      title: 'CTRL FREAK Hackathon',
      type: 'Hackathon',
      issuer: 'HackBriven · YORK IE, Ahmedabad',
      date: '04 October 2026',
      credentialId: 'CTRLF-6NDY8V',
    },
    {
      title: 'Innovate 4 Impact: AI4SDG Global Hackathon 2026',
      type: 'Hackathon',
      issuer: 'Bharati Vidyapeeth COE, Pune & IEEE WIE',
      date: '12 September 2026',
    },
    {
      title: 'AGENT X24 — 24-Hour Hackathon',
      type: 'Hackathon',
      issuer: 'Dept. of CSE, Sanjivani University',
      date: '22–23 August 2026',
    },
    {
      title: 'Adobe University Hackathon',
      type: 'Hackathon',
      issuer: 'Adobe × Unstop',
      date: '09 August 2026',
      pdfUrl: 'https://portfolio-kohl-delta-0nqqag4qzh.vercel.app/assets/certificates/cer4.pdf',
    },
    {
      title: 'Lun4R CTF 2026',
      type: 'CTF',
      issuer: 'Rajadhani Institute of Engineering & Technology (Unstop)',
      date: '2026',
      pdfUrl: 'https://portfolio-kohl-delta-0nqqag4qzh.vercel.app/assets/certificates/cer_extra.pdf',
    },
    {
      title: 'Illuminate Entrepreneurship Bootcamp',
      type: 'Bootcamp',
      issuer: 'E-Cell, IIT Bombay · Bhonsala Military College',
      date: '08 November 2025',
    },
    {
      title: 'Smart India Hackathon 2025 — Internal Hackathon',
      type: 'Hackathon',
      issuer: 'Sanjivani University · MoE Innovation Cell',
      date: '13–14 September 2025',
      credentialId: 'SIH-CERT-2025-245',
    },
    {
      title: 'Jaipur Cybrathon 2K25 (Team Secureshell)',
      type: 'CTF',
      issuer: 'Suresh Gyan Vihar University',
      date: '2025',
    },
  ] as CredentialItem[],
  timeline: [
    {
      step: '01',
      category: 'Milestone',
      period: 'Jul 2025',
      title: 'Open-Source Cybersecurity Journey Begins',
      organization: 'GitHub (@H-A-C-K-design)',
      description:
        'Established GitHub profile and began publishing defensive security tools, network scanners, and educational cybersecurity utilities.',
      highlights: ['31 public repositories launched since Jul 2025', 'Python & systems fundamentals'],
    },
    {
      step: '02',
      category: 'Hackathon',
      period: '13–14 Sep 2025',
      title: 'Smart India Hackathon 2025 — Internal Edition',
      organization: 'Sanjivani University · Team Farm Vision',
      description:
        'Presented technical solution architecture during the MoE Institution’s Innovation Council internal Smart India Hackathon.',
      highlights: ['Idea Presentation', 'Team collaboration & rapid prototyping'],
      credentialId: 'SIH-CERT-2025-245',
    },
    {
      step: '03',
      category: 'Milestone',
      period: '08 Nov 2025',
      title: 'Illuminate Entrepreneurship Bootcamp',
      organization: 'E-Cell, IIT Bombay · Bhonsala Military College',
      description:
        'Completed intensive innovation and startup architecture bootcamp conducted in association with E-Cell, IIT Bombay.',
      highlights: ['Product strategy', 'Security-driven venture modeling'],
    },
    {
      step: '04',
      category: 'CTF & Security',
      period: '2025',
      title: 'Jaipur Cybrathon 2K25',
      organization: 'Suresh Gyan Vihar University · Team Secureshell',
      description:
        'Represented Team Secureshell in competitive cybersecurity challenges focusing on teamwork, vulnerability discovery, and problem solving.',
      highlights: ['Team Secureshell', 'Applied cybersecurity problem solving'],
    },
    {
      step: '05',
      category: 'Internship',
      period: '06 Apr – 06 May 2026',
      title: 'Cloud Computing Internship',
      organization: 'Corizo (IIT Bombay Mood Indigo)',
      description:
        'Completed hands-on Cloud Computing internship covering cloud architecture, deployment pipelines, and infrastructure fundamentals.',
      highlights: ['Cloud infrastructure', 'Verified Dice ID: CRZ070392'],
      credentialId: 'CRZ070392',
    },
    {
      step: '06',
      category: 'Internship',
      period: '01 Jul – 31 Jul 2026',
      title: 'Cyber Security Internship',
      organization: 'Thiranex (MSME Registered)',
      description:
        'Completed dedicated Cyber Security internship applying offensive & defensive methodology, vulnerability scanning, and authentication hardening.',
      highlights: ['Vulnerability Scanner & Phishing Mail Scanner', 'Verified ID: THX-JUL0126-515'],
      credentialId: 'THX-JUL0126-515',
    },
    {
      step: '07',
      category: 'Engineering',
      period: 'Aug – Sep 2026',
      title: 'Full-Stack Security Platforms & Hackathon Sprint',
      organization: 'Adobe University Hackathon · AGENT X24 · Innovate 4 Impact',
      description:
        'Engineered CyberForge Academy (HACKERLAB), Vanguard Bug Bounty Platform, APE Pentest Engine, and competed across 3 major hackathons.',
      highlights: [
        'Adobe University Hackathon (09 Aug 2026)',
        'AGENT X24 24-Hr Hackathon (22–23 Aug 2026)',
        'Innovate 4 Impact AI4SDG Global Hackathon (12 Sep 2026)',
      ],
    },
    {
      step: '08',
      category: 'CTF & Security',
      period: '19 Sep 2026',
      title: 'NULL ORIGIN CTF 2026 — 24-Hour International CTF',
      organization: 'CyberHX · INE · OffSec · Unstop',
      description:
        'Competed in the 24-hour international Capture The Flag competition solving real-world exploitation, web, and forensics challenges.',
      highlights: ['24-hour international CTF', 'Verified at creds.cyberhx.com'],
      credentialId: 'NO-2026-6C8BCC',
    },
    {
      step: '09',
      category: 'Engineering',
      period: 'Oct – Nov 2026',
      title: 'CTRL FREAK Hackathon, MEMOCHECK & Isolated Malware Lab',
      organization: 'YORK IE Ahmedabad · Sanjivani University CSBC',
      description:
        'Built MEMOCHECK (Solidity + SHA-256 + IPFS), competed at CTRL FREAK Ahmedabad (04 Oct), and earned Top Performing Team in Mission Exploit 2.0 State CTF.',
      highlights: [
        'Top Performing Team — Mission Exploit 2.0 State Edition (CSBC-6YL5R8)',
        'MEMOCHECK live deployment on Vercel',
        'CAPSTONENPC isolated Kali Linux VirtualBox sandbox',
      ],
      credentialId: 'CTRLF-6NDY8V / CSBC-6YL5R8',
    },
  ] as TimelineItem[],
  collaborationScopes: [
    {
      code: '01',
      title: 'Penetration Testing Labs',
      description:
        'Authorized attack-surface mapping, OWASP Top 10 verification, and reproducible remediation reporting in Kali Linux & Burp Suite.',
      tags: ['Kali Linux', 'Burp Suite', 'Nmap', 'OWASP'],
    },
    {
      code: '02',
      title: 'Full-Stack Security Engineering',
      description:
        'Building production systems with Argon2id hashing, rotating JWT/OTP 2FA authentication, signed storage URLs, and Solidity integrity anchoring.',
      tags: ['TypeScript', 'Next.js', 'PostgreSQL', 'Solidity'],
    },
    {
      code: '03',
      title: 'CTF Team Collaborations',
      description:
        'Active competitive CTF problem solver across web exploitation, binary decoding, forensics, and OSINT with proven state & international results.',
      tags: ['Web Exploitation', 'Forensics', 'OSINT', 'Docker'],
    },
    {
      code: '04',
      title: 'Security Internships & Research',
      description:
        'Open to offensive/defensive security internships, threat automation tooling projects, and academic research collaborations.',
      tags: ['Python Automation', 'Malware Sandbox', 'ML Detection'],
    },
  ],
  workProcess: [
    {
      step: '01',
      icon: 'search' as const,
      title: 'DISCOVER',
      description: 'Reconnaissance, OSINT footprinting, and mapping target attack surfaces.',
    },
    {
      step: '02',
      icon: 'lightbulb' as const,
      title: 'IDEATE',
      description: 'Threat modeling, vulnerability triage, and planning defensive strategies.',
    },
    {
      step: '03',
      icon: 'pen' as const,
      title: 'DESIGN',
      description: 'Architecting zero-trust auth, cryptographic integrity, and clean UX.',
    },
    {
      step: '04',
      icon: 'code' as const,
      title: 'DEVELOP',
      description: 'Building fast, hardened full-stack platforms and security automation.',
    },
    {
      step: '05',
      icon: 'send' as const,
      title: 'DELIVER',
      description: 'Penetration testing, verifying patches, and launching with confidence.',
    },
  ],
  quote: {
    text: 'Security is not just how a system looks, but how resilient it is under pressure.',
    signature: 'Durgesh',
    cta: "LET'S SECURE SOMETHING GREAT TOGETHER.",
  },
  contact: {
    headingLine1: "LET'S WORK",
    headingLine2: 'TOGETHER',
    description:
      'Open to cybersecurity internships, CTF team collaborations, penetration testing labs, and full-stack security engineering projects.',
    statusBadge: 'OPEN TO COLLABORATIONS',
    email: 'durgeshgaikwad363@gmail.com',
    githubLabel: 'github.com/H-A-C-K-design',
    githubUrl: 'https://github.com/H-A-C-K-design',
    institutionLabel: 'Sanjivani University (SCE), Kopargaon',
    locationLabel: 'Nashik, Maharashtra, India',
  },
};
