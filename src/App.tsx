import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Award,
  Briefcase,
  Check,
  Copy,
  Cpu,
  Download,
  ExternalLink,
  FileText,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Terminal,
} from 'lucide-react';
import { Navbar } from './components/Navbar';
import { ProjectModal } from './components/ProjectModal';
import { Vt100Preview } from './components/Vt100Preview';
import { Lang, UI_COPY } from './data/i18n';
import { EDUCATION, EXPERIENCE, HONORS, PROFILE, SKILL_GROUPS } from './data/profile';
import { Project, ProjectCategory, PROJECTS } from './data/projects';

type FilterKey = 'all' | ProjectCategory;

function getInitialLang(): Lang {
  if (typeof window === 'undefined') return 'en';
  const param = new URLSearchParams(window.location.search).get('lang');
  if (param === 'pt' || param === 'en') return param;
  const stored = window.localStorage.getItem('portfolio_lang');
  if (stored === 'pt' || stored === 'en') return stored;
  return navigator.language.toLowerCase().startsWith('pt') ? 'pt' : 'en';
}

function getInitialTheme(): 'dark' | 'light' {
  if (typeof window === 'undefined') return 'dark';
  const stored = window.localStorage.getItem('portfolio_theme');
  if (stored === 'dark' || stored === 'light') return stored;
  return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
}

export function App() {
  const [lang, setLang] = useState<Lang>(getInitialLang);
  const [theme, setTheme] = useState<'dark' | 'light'>(getInitialTheme);
  const [filter, setFilter] = useState<FilterKey>('all');
  const [includeFeaturedInArchive, setIncludeFeaturedInArchive] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    window.localStorage.setItem('portfolio_theme', theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.setAttribute('lang', lang === 'pt' ? 'pt-BR' : 'en');
    window.localStorage.setItem('portfolio_lang', lang);
  }, [lang]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleCloseModal = useCallback(() => {
    setSelectedProject(null);
  }, []);

  const featuredProjects = useMemo(() => PROJECTS.filter((p) => p.featured), []);

  const filteredProjects = useMemo(() => {
    const base = includeFeaturedInArchive ? PROJECTS : PROJECTS.filter((p) => !p.featured);
    if (filter === 'all') return base;
    return base.filter((p) => p.category === filter);
  }, [filter, includeFeaturedInArchive]);

  const filterKeys: FilterKey[] = ['all', 'embedded', 'systems', 'iot', 'fundamentals'];

  const handleCopyEmail = async () => {
    let success = false;
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      success = true;
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = PROFILE.email;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        success = document.execCommand('copy');
      } finally {
        document.body.removeChild(textarea);
      }
    }

    if (success) {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      setCopied(true);
      copyTimerRef.current = window.setTimeout(() => {
        setCopied(false);
        copyTimerRef.current = null;
      }, 2000);
    }
  };

  const cvHref = PROFILE.cvAvailable
    ? PROFILE.cvPath
    : `mailto:${PROFILE.email}?subject=${encodeURIComponent('CV / Resume Request')}`;
  const cvLabel = PROFILE.cvAvailable ? UI_COPY.hero.ctaCv[lang] : UI_COPY.hero.ctaCvRequest[lang];
  const cvTitle = PROFILE.cvAvailable
    ? UI_COPY.hero.cvTooltip[lang]
    : UI_COPY.hero.cvRequestTooltip[lang];

  return (
    <div id="top">
      <Navbar
        lang={lang}
        onToggleLang={() => setLang((prev) => (prev === 'en' ? 'pt' : 'en'))}
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
      />

      <main>
        {/* Hero */}
        <section className="hero">
          <div className="container">
            <div className="hero-badge mono">
              <Cpu size={15} />
              <span>{UI_COPY.hero.badge[lang]}</span>
            </div>

            <p className="hero-name mono">{PROFILE.fullName}</p>
            <h1 className="hero-title">
              {lang === 'en' ? (
                <>
                  Building reliable software <span>close to the metal</span>.
                </>
              ) : (
                <>
                  Construindo software confiável <span>próximo ao hardware</span>.
                </>
              )}
            </h1>
            <p className="hero-summary">{UI_COPY.hero.summary[lang]}</p>

            <div className="hero-actions">
              <a href="#featured" className="btn btn-primary">
                <span>{UI_COPY.hero.ctaProjects[lang]}</span>
                <ArrowRight size={16} />
              </a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                <Github size={16} />
                <span>{UI_COPY.hero.ctaGithub[lang]}</span>
              </a>
              <a
                href={cvHref}
                download={PROFILE.cvAvailable ? true : undefined}
                className="btn btn-secondary"
                title={cvTitle}
              >
                <Download size={16} />
                <span>{cvLabel}</span>
              </a>
            </div>

            <div className="hero-telemetry">
              <div className="telemetry-item">
                <div className="telemetry-label mono">{UI_COPY.hero.statResearch[lang]}</div>
                <div className="telemetry-value mono">{UI_COPY.hero.statResearchValue[lang]}</div>
              </div>
              <div className="telemetry-item">
                <div className="telemetry-label mono">{UI_COPY.hero.statFocus[lang]}</div>
                <div className="telemetry-value mono">{UI_COPY.hero.statFocusValue[lang]}</div>
              </div>
              <div className="telemetry-item">
                <div className="telemetry-label mono">{UI_COPY.hero.statLocation[lang]}</div>
                <div className="telemetry-value" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <MapPin size={15} color="var(--accent)" />
                  <span>{UI_COPY.hero.statLocationValue[lang]}</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 01 / Featured Projects */}
        <section id="featured" className="section">
          <div className="container">
            <div className="section-header">
              <div className="section-eyebrow mono">{UI_COPY.featured.eyebrow[lang]}</div>
              <h2 className="section-title">{UI_COPY.featured.title[lang]}</h2>
              <p className="section-subtitle">{UI_COPY.featured.subtitle[lang]}</p>
            </div>

            <div className="featured-grid">
              {featuredProjects.map((project) => (
                <article
                  key={project.id}
                  className={`project-card ${project.visualStyle === 'vt100' ? 'vt100-card' : ''}`}
                >
                  <div>
                    <div className="card-top">
                      <span className="repo-pill mono">
                        <Terminal size={13} />
                        <span>{project.repoName}</span>
                      </span>
                      <span className="card-meta mono">
                        {project.primaryLanguage} · {project.year}
                      </span>
                    </div>

                    <h3 className="card-title">{project.title[lang]}</h3>
                    <p className="card-tagline">{project.tagline[lang]}</p>

                    {project.visualStyle === 'vt100' && <Vt100Preview lang={lang} />}

                    <div className="tag-row">
                      {project.tags.map((tag) => (
                        <span key={tag} className="tag mono">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="card-footer">
                    <button
                      type="button"
                      className="card-inspect card-inspect-btn"
                      onClick={() => setSelectedProject(project)}
                      aria-label={`${project.title[lang]} — ${UI_COPY.featured.inspect[lang]}`}
                    >
                      <span>{UI_COPY.featured.inspect[lang]}</span>
                      <ArrowRight size={14} />
                    </button>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="card-repo-link"
                    >
                      <span>{UI_COPY.featured.repo[lang]}</span>
                      <ExternalLink size={14} />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 02 / Experience */}
        <section id="experience" className="section">
          <div className="container">
            <div className="section-header">
              <div className="section-eyebrow mono">{UI_COPY.experience.eyebrow[lang]}</div>
              <h2 className="section-title">{UI_COPY.experience.title[lang]}</h2>
              <p className="section-subtitle">{UI_COPY.experience.subtitle[lang]}</p>
            </div>

            <div className="experience-list">
              {EXPERIENCE.map((exp) => (
                <article key={exp.id} className="experience-card">
                  <div className="experience-head">
                    <div>
                      <h3 className="experience-role">
                        <Briefcase size={16} color="var(--accent)" />
                        <span>{exp.role[lang]}</span>
                      </h3>
                      <p className="info-org" style={{ marginBottom: 0 }}>
                        {exp.org}
                      </p>
                    </div>
                    <span className="experience-period mono">{exp.period[lang]}</span>
                  </div>
                  <ul className="experience-bullets">
                    {exp.bullets.map((bullet, idx) => (
                      <li key={idx}>{bullet[lang]}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 03 / Education, Honors & Ongoing Thesis */}
        <section id="about" className="section">
          <div className="container">
            <div className="section-header">
              <div className="section-eyebrow mono">{UI_COPY.about.eyebrow[lang]}</div>
              <h2 className="section-title">{UI_COPY.about.title[lang]}</h2>
            </div>

            <div className="about-grid">
              <div className="info-panel">
                <div className="edu-stack">
                  {EDUCATION.map((edu) => (
                    <div key={edu.id} className="edu-item">
                      <div className="experience-head" style={{ marginBottom: '0.35rem' }}>
                        <h3 className="experience-role">
                          <GraduationCap size={17} color="var(--accent)" />
                          <span>{edu.degree[lang]}</span>
                        </h3>
                        <span className="experience-period mono">{edu.period[lang]}</span>
                      </div>
                      <p className="info-org" style={{ marginBottom: '0.35rem' }}>
                        {edu.institution[lang]}
                      </p>
                      <p className="edu-metrics mono">{edu.metrics[lang]}</p>
                      <p className="info-body" style={{ marginBottom: 0 }}>
                        {edu.details[lang]}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="info-panel" style={{ display: 'flex', flexDirection: 'column', gap: '1.35rem' }}>
                <div className="thesis-box">
                  <span className="thesis-badge mono">{UI_COPY.about.thesisBadge[lang]}</span>
                  <h3 className="thesis-title">{UI_COPY.about.thesisTitle[lang]}</h3>
                  <p className="info-body" style={{ marginBottom: 0 }}>
                    {UI_COPY.about.thesisDesc[lang]}
                  </p>
                  <p className="thesis-note mono">{UI_COPY.about.thesisNote[lang]}</p>
                </div>

                <div>
                  <h3 className="experience-role" style={{ marginBottom: '0.75rem' }}>
                    <Award size={17} color="var(--accent-alt)" />
                    <span>{UI_COPY.about.honorsTitle[lang]}</span>
                  </h3>
                  <ul className="interest-list" style={{ marginTop: 0 }}>
                    {HONORS.map((item, idx) => (
                      <li key={idx}>
                        <span className="interest-bullet mono">&gt;_</span>
                        <span>{item[lang]}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 04 / Technical Skills */}
        <section id="skills" className="section">
          <div className="container">
            <div className="section-header">
              <div className="section-eyebrow mono">{UI_COPY.skills.eyebrow[lang]}</div>
              <h2 className="section-title">{UI_COPY.skills.title[lang]}</h2>
              <p className="section-subtitle">{UI_COPY.skills.subtitle[lang]}</p>
            </div>

            <div className="skills-grid">
              {SKILL_GROUPS.map((group) => (
                <div key={group.id} className="skill-group">
                  <h3 className="skill-group-title mono">{group.label[lang]}</h3>
                  <div className="skill-pills">
                    {group.items.map((item) => (
                      <span key={item} className="skill-pill mono">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 05 / Public Archive */}
        <section id="projects" className="section">
          <div className="container">
            <div className="section-header">
              <div className="section-eyebrow mono">{UI_COPY.catalog.eyebrow[lang]}</div>
              <h2 className="section-title">{UI_COPY.catalog.title[lang]}</h2>
              <p className="section-subtitle">{UI_COPY.catalog.subtitle[lang]}</p>
            </div>

            <div className="filter-controls">
              <div className="filter-bar" role="group" aria-label={UI_COPY.catalog.filtersLabel[lang]}>
                {filterKeys.map((key) => (
                  <button
                    key={key}
                    type="button"
                    aria-pressed={filter === key}
                    className={`filter-btn ${filter === key ? 'active' : ''}`}
                    onClick={() => setFilter(key)}
                  >
                    {UI_COPY.catalog.filters[key][lang]}
                  </button>
                ))}
              </div>

              <div className="filter-meta">
                <label className="archive-toggle">
                  <input
                    type="checkbox"
                    checked={includeFeaturedInArchive}
                    onChange={(e) => setIncludeFeaturedInArchive(e.target.checked)}
                  />
                  <span>{UI_COPY.catalog.includeFeatured[lang]}</span>
                </label>
                <span className="mono" aria-live="polite">
                  {UI_COPY.catalog.showingCount[lang]} {filteredProjects.length}{' '}
                  {filteredProjects.length === 1
                    ? UI_COPY.catalog.projectWord[lang]
                    : UI_COPY.catalog.projectsWord[lang]}
                </span>
              </div>
            </div>

            <div className="archive-grid">
              {filteredProjects.map((project) => (
                <article key={project.id} className="archive-card">
                  <div>
                    <div className="archive-card-head">
                      <span className={`tier-badge mono ${project.featured ? 'featured' : 'secondary'}`}>
                        {project.featured
                          ? UI_COPY.catalog.featuredTag[lang]
                          : UI_COPY.catalog.secondaryTag[lang]}
                      </span>
                      <span className="card-meta mono">
                        {project.primaryLanguage} · {project.year}
                      </span>
                    </div>

                    <h3 className="archive-title">{project.title[lang]}</h3>
                    <p className="archive-desc">{project.tagline[lang]}</p>

                    <div className="tag-row">
                      {project.tags.slice(0, 4).map((tag) => (
                        <span key={tag} className="tag mono">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="archive-footer">
                    <button
                      type="button"
                      className="card-inspect"
                      style={{ background: 'none', border: 'none', padding: 0, fontWeight: 600 }}
                      onClick={() => setSelectedProject(project)}
                    >
                      <span>{UI_COPY.featured.inspect[lang]}</span>
                      <ArrowRight size={13} />
                    </button>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="card-repo-link"
                    >
                      <Github size={14} />
                      <span>GitHub</span>
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 06 / Contact */}
        <section id="contact" className="section">
          <div className="container">
            <div className="section-header">
              <div className="section-eyebrow mono">{UI_COPY.contact.eyebrow[lang]}</div>
              <h2 className="section-title">{UI_COPY.contact.title[lang]}</h2>
              <p className="section-subtitle">{UI_COPY.contact.subtitle[lang]}</p>
            </div>

            <div className="contact-grid">
              <div className="contact-card">
                <a href={`mailto:${PROFILE.email}`} className="contact-left">
                  <span className="contact-icon">
                    <Mail size={19} />
                  </span>
                  <div style={{ minWidth: 0 }}>
                    <div className="contact-label mono">{UI_COPY.contact.emailLabel[lang]}</div>
                    <div className="contact-value mono">{PROFILE.email}</div>
                  </div>
                </a>
                <button
                  type="button"
                  className={`copy-btn mono ${copied ? 'copied' : ''}`}
                  onClick={handleCopyEmail}
                >
                  {copied ? <Check size={14} /> : <Copy size={14} />}
                  <span>{copied ? UI_COPY.contact.copied[lang] : UI_COPY.contact.copyEmail[lang]}</span>
                </button>
                <span className="sr-only" aria-live="polite">
                  {copied ? UI_COPY.contact.copied[lang] : ''}
                </span>
              </div>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-card"
              >
                <div className="contact-left">
                  <span className="contact-icon">
                    <Github size={19} />
                  </span>
                  <div>
                    <div className="contact-label mono">{UI_COPY.contact.githubLabel[lang]}</div>
                    <div className="contact-value mono">github.com/{PROFILE.handle}</div>
                  </div>
                </div>
                <ExternalLink size={16} color="var(--text-faint)" />
              </a>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-card"
              >
                <div className="contact-left">
                  <span className="contact-icon">
                    <Linkedin size={19} />
                  </span>
                  <div style={{ minWidth: 0 }}>
                    <div className="contact-label mono">{UI_COPY.contact.linkedinLabel[lang]}</div>
                    <div className="contact-value mono">{PROFILE.linkedinDisplay}</div>
                  </div>
                </div>
                <ExternalLink size={16} color="var(--text-faint)" />
              </a>

              <a
                href={cvHref}
                download={PROFILE.cvAvailable ? true : undefined}
                className="contact-card"
                title={cvTitle}
              >
                <div className="contact-left">
                  <span className="contact-icon">
                    <FileText size={19} />
                  </span>
                  <div>
                    <div className="contact-label mono">{UI_COPY.contact.cvLabel[lang]}</div>
                    <div className="contact-value">{cvLabel}</div>
                  </div>
                </div>
                <Download size={16} color="var(--text-faint)" />
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <span className="mono">
            © {new Date().getFullYear()} {PROFILE.displayName}
          </span>
          <span>{UI_COPY.footer.builtWith[lang]}</span>
        </div>
      </footer>

      <ProjectModal
        project={selectedProject}
        lang={lang}
        onClose={handleCloseModal}
      />
    </div>
  );
}

export default App;
