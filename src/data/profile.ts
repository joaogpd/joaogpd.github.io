import { LocalizedText } from './i18n';

export interface SkillGroup {
  id: string;
  label: LocalizedText;
  items: string[];
}

export interface ExperienceItem {
  id: string;
  role: LocalizedText;
  org: string;
  period: LocalizedText;
  bullets: LocalizedText[];
}

export interface EducationItem {
  id: string;
  degree: LocalizedText;
  institution: LocalizedText;
  period: LocalizedText;
  metrics: LocalizedText;
  details: LocalizedText;
}

export const PROFILE = {
  fullName: 'João Gabriel Peixoto Drumond Lopes',
  displayName: 'João Gabriel Peixoto',
  handle: 'joaogpd',
  email: 'joaog.drumond@gmail.com',
  githubUrl: 'https://github.com/joaogpd',
  linkedinUrl: 'https://www.linkedin.com/in/jo%C3%A3o-gabriel-peixoto-drumond-lopes-1bbb49240/',
  linkedinDisplay: 'in/joão-gabriel-peixoto-drumond-lopes',
  // Set cvAvailable to true once you place your resume PDF at public/cv.pdf
  cvAvailable: true,
  cvPath: `${import.meta.env.BASE_URL}cv.pdf`,
};

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'gistlab',
    role: {
      en: 'Undergraduate Researcher',
      pt: 'Pesquisador de Iniciação Científica',
    },
    org: 'GistLab, PUC-Rio',
    period: {
      en: 'Apr 2023 – Jan 2026 · Aug 2026 – Present',
      pt: 'Abr 2023 – Jan 2026 · Ago 2026 – Atual',
    },
    bullets: [
      {
        en: 'Researched intermittent computing, energy harvesting, and fault tolerance for constrained IoT and edge devices, including intermittent ML execution.',
        pt: 'Pesquisa em computação intermitente, coleta de energia e tolerância a falhas para dispositivos IoT/edge restritos, incluindo execução intermitente de ML.',
      },
      {
        en: 'Developed MSP430 bare-metal peripheral drivers and adapted a portable task scheduler; supported a thesis on energy-loss-tolerant apps using TI CTPL.',
        pt: 'Desenvolvimento de drivers bare-metal para MSP430 e adaptação de escalonador portável; apoio a TCC em aplicações tolerantes a queda de energia com TI CTPL.',
      },
      {
        en: 'Benchmarked the MSP430 Low Energy Accelerator (LEA) for linear-model workloads and documented findings in an internal technical report.',
        pt: 'Benchmarking do Low Energy Accelerator (LEA) do MSP430 para cargas de modelos lineares com relatório técnico interno.',
      },
    ],
  },
  {
    id: 'mind',
    role: {
      en: 'Software Engineering Intern',
      pt: 'Estagiário de Engenharia de Software',
    },
    org: 'MIND, PUC-Rio',
    period: {
      en: 'Sep 2024 – Aug 2025',
      pt: 'Set 2024 – Ago 2025',
    },
    bullets: [
      {
        en: 'Maintained Python scraping pipelines across four publishers (Playwright, BeautifulSoup, requests, proxies, and external APIs).',
        pt: 'Manutenção de pipelines de coleta em Python para quatro veículos (Playwright, BeautifulSoup, requests, proxies e APIs externas).',
      },
      {
        en: 'Built SQL data-quality analyses and feature datasets in Google BigQuery for student attrition and reenrollment prediction.',
        pt: 'Construção de análises de qualidade de dados em SQL e datasets de features no Google BigQuery para previsão de evasão e rematrícula.',
      },
      {
        en: 'Automated inference workflows and model persistence (logistic regression, random forest, XGBoost) and API-based retrieval for U.S. Congress & EU legal sources.',
        pt: 'Automação de inferência e persistência de modelos (regressão logística, random forest, XGBoost) e coleta via API de fontes legislativas dos EUA e UE.',
      },
    ],
  },
  {
    id: 'ta-puc',
    role: {
      en: 'Teaching Assistant',
      pt: 'Monitor Acadêmico',
    },
    org: 'PUC-Rio',
    period: {
      en: 'Aug – Dec 2023 · Aug 2026 – Present',
      pt: 'Ago – Dez 2023 · Ago 2026 – Atual',
    },
    bullets: [
      {
        en: 'Mentored undergraduate students in Data Structures and Reactive Systems, supporting algorithms, C/embedded programming, and reactive design.',
        pt: 'Monitoria nas disciplinas de Estruturas de Dados e Sistemas Reativos, auxiliando alunos em algoritmos, programação e projeto de sistemas reativos.',
      },
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'puc-rio',
    degree: {
      en: 'B.Sc. in Computer Engineering',
      pt: 'Bacharelado em Engenharia de Computação',
    },
    institution: {
      en: 'Pontifical Catholic University of Rio de Janeiro (PUC-Rio)',
      pt: 'Pontifícia Universidade Católica do Rio de Janeiro (PUC-Rio)',
    },
    period: {
      en: '2022 – Expected 2027',
      pt: '2022 – Previsão 2027',
    },
    metrics: {
      en: 'GPA: 9.3 / 10 · Fundação Behring Scholar (100% merit tuition)',
      pt: 'CR: 9,3 / 10 · Bolsista Fundação Behring (100% mérito)',
    },
    details: {
      en: 'Inaugural-cohort Fundação Behring Scholar. Focus on embedded systems, computer architecture, operating systems, low-level C, and reactive systems.',
      pt: 'Turma inaugural da Bolsa Fundação Behring. Foco em sistemas embarcados, arquitetura de computadores, sistemas operacionais, C de baixo nível e sistemas reativos.',
    },
  },
  {
    id: 'polimi',
    degree: {
      en: 'Exchange — Computer Science & Engineering',
      pt: 'Intercâmbio — Ciência e Engenharia da Computação',
    },
    institution: {
      en: 'Politecnico di Milano, Italy',
      pt: 'Politecnico di Milano, Itália',
    },
    period: {
      en: 'Feb 2026 – Jul 2026',
      pt: 'Fev 2026 – Jul 2026',
    },
    metrics: {
      en: 'Average: 27 / 30 · 30/30 cum laude in Internet of Things',
      pt: 'Média: 27 / 30 · 30/30 cum laude em Internet of Things',
    },
    details: {
      en: 'International academic exchange focused on IoT systems and computer engineering coursework.',
      pt: 'Intercâmbio acadêmico internacional com destaque em sistemas de Internet das Coisas (IoT).',
    },
  },
];

export const HONORS: LocalizedText[] = [
  {
    en: 'Fundação Behring Scholar — Inaugural PUC-Rio cohort (100% merit-based tuition scholarship).',
    pt: 'Bolsista Fundação Behring — Turma inaugural PUC-Rio (bolsa integral de 100% por mérito).',
  },
  {
    en: 'Gold Medal — Brazilian National Science Olympiad (ONC), 2020.',
    pt: 'Medalha de Ouro — Olimpíada Nacional de Ciências (ONC), 2020.',
  },
  {
    en: 'Academic Excellence Certificate — ENG4010 (PUC-Rio).',
    pt: 'Certificado de Excelência Acadêmica — ENG4010 (PUC-Rio).',
  },
  {
    en: 'Languages — Portuguese (native) · English (IELTS 8.5, CEFR C2).',
    pt: 'Idiomas — Português (nativo) · Inglês (IELTS 8.5, CEFR C2).',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'languages',
    label: { en: 'Languages', pt: 'Linguagens' },
    items: ['C', 'Python', 'SQL', 'C++', 'Lua', 'Assembly', 'Shell / Bash', 'LaTeX'],
  },
  {
    id: 'mcus',
    label: { en: 'Embedded & Hardware', pt: 'Embarcados & Hardware' },
    items: ['TI MSP430FR5994 (FRAM & LEA)', 'ESP32-C2 (ESP8684)', 'ATmega328P / Arduino', 'NodeMCU (ESP8266)', 'TI CC1101 Sub-GHz RF', 'Code Composer Studio', 'EnergyTrace++'],
  },
  {
    id: 'protocols',
    label: { en: 'Peripherals & Systems', pt: 'Periféricos & Sistemas' },
    items: ['SPI / UART / ADC / RTC', 'FRAM Checkpointing (CRC-16)', 'ANSI/VT100', 'MQTT & HTTP', 'POSIX Threads & Sockets', 'Linux / UNIX', 'GNU Make'],
  },
  {
    id: 'data-ml',
    label: { en: 'Data, ML & Web Tooling', pt: 'Dados, ML & Ferramentas Web' },
    items: ['Google BigQuery', 'pandas', 'scikit-learn', 'XGBoost', 'Matplotlib / Jupyter', 'Playwright', 'BeautifulSoup', 'REST APIs', 'Git & GitHub'],
  },
];
