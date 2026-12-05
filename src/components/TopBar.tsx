import React from 'react';
import {
  BookMarked,
  BookOpen,
  Command,
  Library,
  Menu,
  Monitor,
  Moon,
  Network,
  NotebookPen,
  PanelLeftClose,
  PanelLeftOpen,
  Rocket,
  Route,
  Search,
  Sun,
} from 'lucide-react';
import { ActiveView, OperatingSystem } from '../types/academy';

interface TopBarProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  os: OperatingSystem;
  onChangeOS: (os: OperatingSystem) => void;
  activeView: ActiveView;
  onSelectView: (view: ActiveView) => void;
  sidebarCollapsed: boolean;
  onToggleSidebar: () => void;
  onOpenMobileMenu: () => void;
  onOpenSearch: () => void;
  notesCount: number;
}

const BrandLogo: React.FC = () => (
  <svg width="28" height="28" viewBox="0 0 32 32" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="brandGrad" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#38bdf8" />
        <stop offset="55%" stopColor="#43c7e6" />
        <stop offset="100%" stopColor="#45d6c0" />
      </linearGradient>
    </defs>
    <path
      d="M16 2.5L27.5 9.2V22.8L16 29.5L4.5 22.8V9.2L16 2.5Z"
      fill="url(#brandGrad)"
      fillOpacity="0.18"
      stroke="url(#brandGrad)"
      strokeWidth="1.8"
    />
    <circle cx="16" cy="11.5" r="2.4" fill="url(#brandGrad)" />
    <circle cx="10.8" cy="19.5" r="2.1" fill="#38bdf8" />
    <circle cx="21.2" cy="19.5" r="2.1" fill="#45d6c0" />
    <path
      d="M16 13.8L11.8 18.2M16 13.8L20.2 18.2M12.9 19.5H19.1"
      stroke="url(#brandGrad)"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
  </svg>
);

export const TopBar: React.FC<TopBarProps> = ({
  theme,
  onToggleTheme,
  os,
  onChangeOS,
  activeView,
  onSelectView,
  sidebarCollapsed,
  onToggleSidebar,
  onOpenMobileMenu,
  onOpenSearch,
  notesCount,
}) => {
  const navItems: {
    id: ActiveView;
    label: string;
    icon: React.ReactNode;
    badge?: number;
  }[] = [
    { id: 'lesson', label: 'Dersler', icon: <BookOpen size={15} strokeWidth={1.85} /> },
    { id: 'paths', label: 'Yollar', icon: <Route size={15} strokeWidth={1.85} /> },
    { id: 'setup', label: 'Kurulum', icon: <Rocket size={15} strokeWidth={1.85} /> },
    { id: 'map', label: 'Harita', icon: <Network size={15} strokeWidth={1.85} /> },
    { id: 'glossary', label: 'Sözlük', icon: <BookMarked size={15} strokeWidth={1.85} /> },
    {
      id: 'notes',
      label: 'Notlar',
      icon: <NotebookPen size={15} strokeWidth={1.85} />,
      badge: notesCount > 0 ? notesCount : undefined,
    },
    { id: 'sources', label: 'Kaynaklar', icon: <Library size={15} strokeWidth={1.85} /> },
  ];

  return (
    <header className="top-header">
      {/* Left: Sidebar toggle + Brand */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexShrink: 0 }}>
        <button
          type="button"
          className="btn btn-icon hide-desktop-menu"
          onClick={onOpenMobileMenu}
          aria-label="Müfredat Menüsünü Aç"
          title="Müfredat Menüsü"
          style={{ display: 'none' }}
        >
          <Menu size={18} strokeWidth={1.8} />
        </button>

        <button
          type="button"
          className="btn btn-icon"
          onClick={() => {
            if (window.innerWidth <= 1080) {
              onOpenMobileMenu();
            } else {
              onToggleSidebar();
            }
          }}
          aria-label={sidebarCollapsed ? 'Yan Paneli Aç' : 'Yan Paneli Gizle'}
          title={sidebarCollapsed ? 'Müfredat Panelini Aç' : 'Müfredat Panelini Gizle'}
        >
          {sidebarCollapsed ? (
            <PanelLeftOpen size={17} strokeWidth={1.8} />
          ) : (
            <PanelLeftClose size={17} strokeWidth={1.8} />
          )}
        </button>

        <button
          type="button"
          onClick={() => onSelectView('lesson')}
          aria-label="İkinci Beyin Rehberi, derslere dön"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 9,
            background: 'none',
            border: 'none',
            padding: 0,
            cursor: 'pointer',
            color: 'var(--text-primary)',
            fontFamily: 'inherit',
            textAlign: 'left',
          }}
        >
          <BrandLogo />
          <div>
            <div
              style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 800,
                fontSize: '0.98rem',
                letterSpacing: '-0.025em',
                lineHeight: 1.15,
              }}
            >
              İkinci Beyin Rehberi
            </div>
            <div
              className="brand-subtitle-hide"
              style={{
                fontSize: '0.7rem',
                color: 'var(--text-muted)',
                letterSpacing: '0.01em',
              }}
            >
              AvenoxBeyin V3.20 · Codex · Claude Code · Antigravity
            </div>
          </div>
        </button>
      </div>

      {/* Center: Floating Pill Navigation (Reply.Bot inspired) */}
      <nav className="nav-pill-shell" aria-label="Ana Navigasyon">
        {navItems.map((item) => {
          const isActive = activeView === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectView(item.id)}
              className={`nav-pill-item ${isActive ? 'active' : ''}`}
              aria-current={isActive ? 'page' : undefined}
            >
              {item.icon}
              <span>{item.label}</span>
              {item.badge !== undefined && (
                <span className="nav-pill-badge">{item.badge}</span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Right: OS Switcher + Search + Theme */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
        <div
          className="os-switcher"
          role="group"
          aria-label="İşletim Sistemi Seçimi"
          title="Komutları ve dosya yollarını işletim sistemine göre uyarla"
        >
          <button
            type="button"
            className={`os-switcher-btn ${os === 'windows' ? 'active' : ''}`}
            onClick={() => onChangeOS('windows')}
            aria-pressed={os === 'windows'}
          >
            <Monitor size={13} strokeWidth={2} />
            <span>Win</span>
          </button>
          <button
            type="button"
            className={`os-switcher-btn ${os === 'macos' ? 'active' : ''}`}
            onClick={() => onChangeOS('macos')}
            aria-pressed={os === 'macos'}
          >
            <Command size={13} strokeWidth={2} />
            <span>macOS</span>
          </button>
          <button
            type="button"
            className={`os-switcher-btn ${os === 'linux' ? 'active' : ''}`}
            onClick={() => onChangeOS('linux')}
            aria-pressed={os === 'linux'}
          >
            <span>Linux</span>
          </button>
        </div>

        <button
          type="button"
          className="btn"
          onClick={onOpenSearch}
          aria-label="Tüm içerikte ara"
          style={{ padding: '7px 11px', gap: 7, borderRadius: 999 }}
          title={`Tüm içerikte ara (${os === 'macos' ? '⌘K' : 'Ctrl+K'})`}
        >
          <Search size={14} strokeWidth={1.9} />
          <span className="hide-xs" style={{ fontSize: '0.81rem' }}>
            Ara
          </span>
          <kbd
            className="hide-xs"
            style={{
              fontSize: '0.68rem',
              padding: '1px 6px',
              borderRadius: 6,
              background: 'var(--glass-bg)',
              border: '1px solid var(--glass-border)',
              color: 'var(--text-muted)',
              fontFamily: "'JetBrains Mono', monospace",
            }}
          >
            {os === 'macos' ? '⌘K' : 'Ctrl+K'}
          </kbd>
        </button>

        <button
          type="button"
          className="btn btn-icon"
          onClick={onToggleTheme}
          style={{ borderRadius: 999 }}
          title={theme === 'dark' ? 'Açık Temaya Geç' : 'Koyu Temaya Geç'}
          aria-label="Tema Değiştir"
        >
          {theme === 'dark' ? <Sun size={16} strokeWidth={1.85} /> : <Moon size={16} strokeWidth={1.85} />}
        </button>
      </div>
    </header>
  );
};
