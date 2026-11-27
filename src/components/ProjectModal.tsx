import { useEffect, useRef } from 'react';
import { ExternalLink, Terminal, X } from 'lucide-react';
import { Lang, UI_COPY } from '../data/i18n';
import { Project } from '../data/projects';
import { Vt100Preview } from './Vt100Preview';

interface ProjectModalProps {
  project: Project | null;
  lang: Lang;
  onClose: () => void;
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';

export function ProjectModal({ project, lang, onClose }: ProjectModalProps) {
  const panelRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!project) return;

    const prevActive = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Move focus into the dialog on open
    closeBtnRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }

      if (e.key === 'Tab' && panelRef.current) {
        const focusables = Array.from(
          panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
        );
        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      prevActive?.focus();
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      onClick={onClose}
    >
      <div
        ref={panelRef}
        className="modal-panel"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          <div>
            <div className="repo-pill mono" style={{ marginBottom: '0.65rem' }}>
              <Terminal size={13} />
              <span>{project.repoName}</span>
            </div>
            <h3 id="modal-project-title" style={{ fontSize: '1.45rem' }}>
              {project.title[lang]}
            </h3>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label={UI_COPY.modal.close[lang]}
          >
            <X size={18} />
          </button>
        </div>

        {project.visualStyle === 'vt100' && <Vt100Preview lang={lang} expanded />}

        <p className="modal-description">{project.description[lang]}</p>

        {(project.hardware || project.toolchain) && (
          <div className="modal-meta-grid">
            {project.hardware && (
              <div className="modal-meta-box">
                <div className="modal-meta-label mono">{UI_COPY.modal.hardware[lang]}</div>
                <div className="modal-meta-text">{project.hardware[lang]}</div>
              </div>
            )}
            {project.toolchain && (
              <div className="modal-meta-box">
                <div className="modal-meta-label mono">{UI_COPY.modal.toolchain[lang]}</div>
                <div className="tag-row" style={{ marginBottom: 0 }}>
                  {project.toolchain.map((item) => (
                    <span key={item} className="tag mono">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {project.highlights && project.highlights.length > 0 && (
          <div className="modal-highlights">
            <h4 className="mono">{UI_COPY.modal.architecture[lang]}</h4>
            <ul>
              {project.highlights.map((item, idx) => (
                <li key={idx}>{item[lang]}</li>
              ))}
            </ul>
          </div>
        )}

        <div className="tag-row">
          {project.tags.map((tag) => (
            <span key={tag} className="tag mono">
              {tag}
            </span>
          ))}
        </div>

        <div className="modal-actions">
          <button type="button" className="btn btn-secondary" onClick={onClose}>
            {UI_COPY.modal.close[lang]}
          </button>
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            <span>{UI_COPY.modal.viewOnGithub[lang]}</span>
            <ExternalLink size={15} />
          </a>
        </div>
      </div>
    </div>
  );
}
