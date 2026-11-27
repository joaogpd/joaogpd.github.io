import { useEffect, useRef, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { Lang, UI_COPY } from '../data/i18n';
import { PROFILE } from '../data/profile';

interface NavbarProps {
  lang: Lang;
  onToggleLang: () => void;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
}

export function Navbar({ lang, onToggleLang, theme, onToggleTheme }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };

    const handleClickOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [menuOpen]);

  const links = [
    { href: '#featured', label: UI_COPY.nav.featured[lang] },
    { href: '#experience', label: UI_COPY.nav.experience[lang] },
    { href: '#about', label: UI_COPY.nav.about[lang] },
    { href: '#skills', label: UI_COPY.nav.skills[lang] },
    { href: '#projects', label: UI_COPY.nav.projects[lang] },
    { href: '#contact', label: UI_COPY.nav.contact[lang] },
  ];

  const themeLabel =
    theme === 'dark' ? UI_COPY.nav.toggleThemeLight[lang] : UI_COPY.nav.toggleThemeDark[lang];

  return (
    <header ref={headerRef} className="navbar">
      <div className="container navbar-inner">
        <a href="#top" className="brand mono">
          <span className="brand-dot" aria-hidden="true" />
          <span>{PROFILE.handle}</span>
        </a>

        <nav className="nav-links" aria-label={UI_COPY.nav.primaryLabel[lang]}>
          {links.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="nav-controls">
          <button
            type="button"
            className="ctrl-btn mono"
            onClick={onToggleLang}
            aria-label={UI_COPY.nav.toggleLangLabel[lang]}
            title={UI_COPY.nav.toggleLangLabel[lang]}
          >
            {lang === 'en' ? 'EN / pt' : 'en / PT'}
          </button>

          <button
            type="button"
            className="ctrl-btn"
            onClick={onToggleTheme}
            aria-label={themeLabel}
            title={themeLabel}
          >
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          <button
            type="button"
            className="ctrl-btn mobile-menu-btn"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={UI_COPY.nav.toggleMenuLabel[lang]}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
          >
            {menuOpen ? <X size={17} /> : <Menu size={17} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav-drawer"
          className="mobile-drawer open"
          aria-label={UI_COPY.nav.primaryLabel[lang]}
        >
          {links.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
