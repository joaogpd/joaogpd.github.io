export type Lang = 'en' | 'pt';

export interface LocalizedText {
  en: string;
  pt: string;
}

export const UI_COPY = {
  nav: {
    primaryLabel: { en: 'Primary navigation', pt: 'Navegação principal' },
    featured: { en: 'Featured', pt: 'Destaques' },
    projects: { en: 'Projects', pt: 'Projetos' },
    experience: { en: 'Experience', pt: 'Experiência' },
    skills: { en: 'Skills', pt: 'Habilidades' },
    about: { en: 'Education', pt: 'Formação' },
    contact: { en: 'Contact', pt: 'Contato' },
    toggleLangLabel: { en: 'Switch language to Portuguese', pt: 'Mudar idioma para Inglês' },
    toggleThemeDark: { en: 'Switch to dark mode', pt: 'Ativar modo escuro' },
    toggleThemeLight: { en: 'Switch to light mode', pt: 'Ativar modo claro' },
    toggleMenuLabel: { en: 'Toggle navigation menu', pt: 'Abrir ou fechar menu de navegação' },
  },
  hero: {
    badge: {
      en: 'Computer Engineering @ PUC-Rio · 9.3/10 GPA · Behring Scholar',
      pt: 'Engenharia de Computação @ PUC-Rio · CR 9,3/10 · Bolsista Behring',
    },
    summary: {
      en: 'Computer Engineering undergraduate (PUC-Rio & Politecnico di Milano exchange) with 3+ years of embedded-systems and intermittent-computing research, plus professional software engineering experience in Python, BigQuery/SQL, and applied ML.',
      pt: 'Graduando em Engenharia de Computação (PUC-Rio e intercâmbio no Politecnico di Milano) com 3+ anos de pesquisa em sistemas embarcados e computação intermitente, além de experiência profissional em Python, BigQuery/SQL e ML aplicado.',
    },
    ctaProjects: { en: 'Explore Projects', pt: 'Ver Projetos' },
    ctaGithub: { en: 'GitHub Profile', pt: 'Perfil no GitHub' },
    ctaCv: { en: 'Download CV', pt: 'Baixar CV' },
    ctaCvRequest: { en: 'Request CV', pt: 'Solicitar CV' },
    cvTooltip: {
      en: 'Download resume (PDF)',
      pt: 'Baixar currículo (PDF)',
    },
    cvRequestTooltip: {
      en: 'Request PDF resume via email',
      pt: 'Solicitar currículo em PDF por e-mail',
    },
    statResearch: { en: 'Research & Industry', pt: 'Pesquisa & Indústria' },
    statResearchValue: {
      en: '3+ yrs GistLab · 1 yr MIND',
      pt: '3+ anos GistLab · 1 ano MIND',
    },
    statFocus: { en: 'Core Stack', pt: 'Stack Principal' },
    statFocusValue: { en: 'C · Python · SQL · MSP430 · ESP32', pt: 'C · Python · SQL · MSP430 · ESP32' },
    statLocation: { en: 'Location & Languages', pt: 'Localização & Idiomas' },
    statLocationValue: {
      en: 'Rio de Janeiro · PT / EN (IELTS 8.5)',
      pt: 'Rio de Janeiro · PT / EN (IELTS 8.5)',
    },
  },
  featured: {
    eyebrow: { en: '01 / SELECTED WORK', pt: '01 / TRABALHOS EM DESTAQUE' },
    title: { en: 'Featured Engineering Projects', pt: 'Projetos de Engenharia em Destaque' },
    subtitle: {
      en: 'Click any project to inspect its architecture, target hardware, toolchain, and design highlights.',
      pt: 'Clique em qualquer projeto para explorar arquitetura, hardware alvo, toolchain e destaques técnicos.',
    },
    inspect: { en: 'Inspect details', pt: 'Ver detalhes' },
    repo: { en: 'Repository', pt: 'Repositório' },
  },
  catalog: {
    eyebrow: { en: '05 / PUBLIC ARCHIVE', pt: '05 / REPOSITÓRIOS PÚBLICOS' },
    title: { en: 'More Public Projects & Archive', pt: 'Mais Projetos Públicos & Arquivo' },
    subtitle: {
      en: 'Additional systems, embedded libraries, and CS coursework repos. Toggle below to include featured projects in the filterable view.',
      pt: 'Repositórios complementares de sistemas, bibliotecas embarcadas e fundamentos. Ative abaixo para incluir os destaques na busca filtrada.',
    },
    filtersLabel: { en: 'Filter projects by category', pt: 'Filtrar projetos por categoria' },
    includeFeatured: { en: 'Include featured', pt: 'Incluir destaques' },
    showingCount: { en: 'Showing', pt: 'Exibindo' },
    projectsWord: { en: 'projects', pt: 'projetos' },
    projectWord: { en: 'project', pt: 'projeto' },
    filters: {
      all: { en: 'All', pt: 'Todos' },
      embedded: { en: 'Embedded & Firmware', pt: 'Embarcados & Firmware' },
      systems: { en: 'Systems & Compilers', pt: 'Sistemas & Compiladores' },
      iot: { en: 'IoT & Hardware', pt: 'IoT & Hardware' },
      fundamentals: { en: 'CS Foundations', pt: 'Fundamentos de CC' },
    },
    featuredTag: { en: 'Featured', pt: 'Destaque' },
    secondaryTag: { en: 'Supporting', pt: 'Complementar' },
  },
  experience: {
    eyebrow: { en: '02 / EXPERIENCE', pt: '02 / EXPERIÊNCIA' },
    title: { en: 'Research, Industry & Teaching', pt: 'Pesquisa, Indústria e Monitoria' },
    subtitle: {
      en: 'Hands-on experience spanning embedded systems research, production Python/SQL data pipelines, and undergraduate mentoring.',
      pt: 'Atuação prática combinando pesquisa em sistemas embarcados, pipelines de dados em Python/SQL e monitoria acadêmica.',
    },
  },
  skills: {
    eyebrow: { en: '04 / TECHNICAL STACK', pt: '04 / STACK TÉCNICO' },
    title: { en: 'Hardware, Systems & Data Stack', pt: 'Hardware, Sistemas e Dados' },
    subtitle: {
      en: 'Tools and platforms used across bare-metal firmware, intermittent computing research, and Python/ML pipelines.',
      pt: 'Ferramentas e plataformas utilizadas em firmware bare-metal, pesquisa em computação intermitente e pipelines em Python/ML.',
    },
  },
  about: {
    eyebrow: { en: '03 / EDUCATION & RESEARCH', pt: '03 / FORMAÇÃO & PESQUISA' },
    title: { en: 'Academic Background, Honors & Thesis', pt: 'Formação Acadêmica, Prêmios & TCC' },
    honorsTitle: { en: 'Honors, Scholarships & Languages', pt: 'Prêmios, Bolsas & Idiomas' },
    thesisBadge: { en: 'ONGOING UNDERGRADUATE THESIS (TCC)', pt: 'TRABALHO DE CONCLUSÃO DE CURSO (EM ANDAMENTO)' },
    thesisTitle: {
      en: 'Impacts of Hardware Faults on Nanosatellites: Evaluation & Adaptation of Software Architectures',
      pt: 'Impactos de Falhas de Hardware em Nanosatélites: Avaliação e Adaptação de Arquiteturas de Software',
    },
    thesisDesc: {
      en: 'Investigating radiation-induced hardware faults (SEEs) and fault-tolerant software architectures for CubeSats built from commercial off-the-shelf (COTS) microcontrollers, focusing on time-bounded, escalating recovery mechanisms and non-volatile checkpointing.',
      pt: 'Investigação de falhas de hardware induzidas por radiação (SEEs) e arquiteturas de software tolerantes a falhas para CubeSats baseados em microcontroladores comerciais (COTS), com foco em recuperação escalonada com tempo limitado e checkpointing não volátil.',
    },
    thesisNote: {
      en: 'Thesis code and manuscript are currently in progress and will be published following defense.',
      pt: 'Código e monografia do TCC estão em desenvolvimento e serão publicados após a defesa.',
    },
  },
  contact: {
    eyebrow: { en: '06 / GET IN TOUCH', pt: '06 / CONTATO' },
    title: { en: "Let's Connect", pt: 'Vamos Conversar' },
    subtitle: {
      en: 'Open to embedded systems, firmware, and software/data engineering roles, as well as academic and research collaborations.',
      pt: 'Aberto a oportunidades em sistemas embarcados, firmware e engenharia de software/dados, além de colaborações acadêmicas e de pesquisa.',
    },
    emailLabel: { en: 'Email', pt: 'E-mail' },
    githubLabel: { en: 'GitHub', pt: 'GitHub' },
    linkedinLabel: { en: 'LinkedIn', pt: 'LinkedIn' },
    cvLabel: { en: 'Curriculum Vitae (PDF)', pt: 'Currículo (PDF)' },
    copyEmail: { en: 'Copy email', pt: 'Copiar e-mail' },
    copied: { en: 'Copied!', pt: 'Copiado!' },
  },
  modal: {
    architecture: { en: 'Technical Highlights', pt: 'Destaques Técnicos' },
    hardware: { en: 'Target Hardware & Environment', pt: 'Hardware Alvo & Ambiente' },
    toolchain: { en: 'Toolchain & Stack', pt: 'Toolchain & Stack' },
    viewOnGithub: { en: 'Open on GitHub', pt: 'Abrir no GitHub' },
    close: { en: 'Close', pt: 'Fechar' },
    terminalLabel: { en: 'LIVE VT100 / ANSI OVER UART PREVIEW (115200 8N1)', pt: 'PRÉVIA VT100 / ANSI VIA UART (115200 8N1)' },
  },
  footer: {
    builtWith: {
      en: 'Built with React, TypeScript & Vite · Hosted on GitHub Pages',
      pt: 'Desenvolvido com React, TypeScript e Vite · Hospedado no GitHub Pages',
    },
  },
} as const;
