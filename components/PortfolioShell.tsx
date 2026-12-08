'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  FolderGit2,
  Briefcase,
  Cpu,
  Mail,
  Github,
  Send,
  ArrowUpRight,
  Copy,
  Check,
  Building2,
  GitBranch,
  ChevronDown,
  ChevronUp,
  Sun,
  Moon,
  Award,
} from 'lucide-react';
import {
  PROFILE,
  PROJECTS,
  EXPERIENCE,
  CAPABILITIES,
  CREDENTIALS,
  type ProjectCategory,
} from '@/lib/data';
import NodeGraph from './NodeGraph';
import ThesisDiagram from './ThesisDiagram';
import BrandMark from './BrandMark';
import MailComposerModal from './MailComposerModal';

type PaneId = 'overview' | 'projects' | 'experience' | 'stack';
type FilterId = 'all' | ProjectCategory;
type PaletteId = 'everforest' | 'gruvbox' | 'miasma' | 'kanagawa';
type ModeId = 'dark' | 'light';

const PALETTES: {
  id: PaletteId;
  label: string;
  dark: { bg: string; accent: string };
  light: { bg: string; accent: string };
}[] = [
  {
    id: 'everforest',
    label: 'everforest',
    dark: { bg: '#232a2e', accent: '#a7c080' },
    light: { bg: '#f3ead3', accent: '#5f8737' },
  },
  {
    id: 'gruvbox',
    label: 'gruvbox',
    dark: { bg: '#1d2021', accent: '#fabd2f' },
    light: { bg: '#f2e5bc', accent: '#b57614' },
  },
  {
    id: 'miasma',
    label: 'miasma',
    dark: { bg: '#1c1d1a', accent: '#c9a554' },
    light: { bg: '#ebe6d8', accent: '#8c6a24' },
  },
  {
    id: 'kanagawa',
    label: 'kanagawa',
    dark: { bg: '#181820', accent: '#7e9cd8' },
    light: { bg: '#f2ecbc', accent: '#4d699b' },
  },
];

const NAV_ITEMS: { id: PaneId; keyNum: string; label: string }[] = [
  { id: 'overview', keyNum: '1', label: 'overview' },
  { id: 'projects', keyNum: '2', label: 'projects/' },
  { id: 'experience', keyNum: '3', label: 'experience.log' },
  { id: 'stack', keyNum: '4', label: 'stack.conf' },
];

const FILTERS: { id: FilterId; label: string }[] = [
  { id: 'all', label: 'all' },
  { id: 'security', label: 'security' },
  { id: 'web', label: 'web' },
  { id: 'systems', label: 'systems' },
];

const PANE_ANIM = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.28, ease: [0.22, 1, 0.36, 1] as const },
};

export default function PortfolioShell() {
  const [palette, setPalette] = useState<PaletteId>('everforest');
  const [mode, setMode] = useState<ModeId>('dark');
  const [activePane, setActivePane] = useState<PaneId>('overview');
  const [filter, setFilter] = useState<FilterId>('all');
  const [showDiagram, setShowDiagram] = useState(true);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [clock, setClock] = useState('');
  const [mailOpen, setMailOpen] = useState(false);

  const mainRef = useRef<HTMLElement | null>(null);
  const manualJumpUntil = useRef<number>(0);

  useEffect(() => {
    try {
      const savedPalette = localStorage.getItem('0xteme_palette') as PaletteId | null;
      const savedMode = localStorage.getItem('0xteme_mode') as ModeId | null;
      if (savedPalette && PALETTES.some((p) => p.id === savedPalette)) {
        setPalette(savedPalette);
      }
      if (savedMode === 'dark' || savedMode === 'light') {
        setMode(savedMode);
      }
    } catch {}
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-palette', palette);
    document.documentElement.setAttribute('data-mode', mode);
    try {
      localStorage.setItem('0xteme_palette', palette);
      localStorage.setItem('0xteme_mode', mode);
    } catch {}
  }, [palette, mode]);

  const cyclePalette = useCallback(() => {
    setPalette((prev) => {
      const idx = PALETTES.findIndex((p) => p.id === prev);
      return PALETTES[(idx + 1) % PALETTES.length].id;
    });
  }, []);

  const toggleMode = useCallback(() => {
    setMode((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  useEffect(() => {
    const tick = () => {
      const now = new Date();
      const formatted = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Africa/Addis_Ababa',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
      }).format(now);
      setClock(`${formatted} EAT`);
    };
    tick();
    const id = window.setInterval(tick, 30000);
    return () => window.clearInterval(id);
  }, []);

  const jumpToPane = useCallback((id: PaneId) => {
    manualJumpUntil.current = Date.now() + 650;
    setActivePane(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  // Automatically sync active TWM pane indicator while scrolling
  useEffect(() => {
    const rootEl = window.innerWidth >= 768 ? mainRef.current : null;
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (Date.now() < manualJumpUntil.current) return;
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActivePane(visible[0].target.id as PaneId);
        }
      },
      {
        root: rootEl,
        rootMargin: '-12% 0px -55% 0px',
        threshold: [0.1, 0.35, 0.6],
      }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMailOpen(false);
        return;
      }
      if (mailOpen || e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      if (target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) return;

      if (e.key === '1') jumpToPane('overview');
      if (e.key === '2') jumpToPane('projects');
      if (e.key === '3') jumpToPane('experience');
      if (e.key === '4') jumpToPane('stack');
      if (e.key.toLowerCase() === 't') cyclePalette();
      if (e.key.toLowerCase() === 'm') toggleMode();
      if (e.key.toLowerCase() === 'c') setMailOpen(true);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [jumpToPane, cyclePalette, toggleMode, mailOpen]);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(PROFILE.email).catch(() => {});
    setCopiedEmail(true);
    window.setTimeout(() => setCopiedEmail(false), 1800);
  };

  const filteredProjects =
    filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  const paneBorder = (id: PaneId) =>
    activePane === id
      ? 'border-[var(--accent)]'
      : 'border-[var(--border)] hover:border-[var(--border-hover)]';

  const statusTone = (status: string) => {
    if (status === 'Live') return 'text-[var(--sage)] border-[var(--sage)]/45 bg-[var(--sage)]/12';
    if (status === 'In Progress')
      return 'text-[var(--amber)] border-[var(--amber)]/45 bg-[var(--amber)]/12';
    if (status === 'Open-Source PR')
      return 'text-[var(--accent)] border-[var(--accent)]/45 bg-[var(--accent)]/12';
    return 'text-[var(--text-muted)] border-[var(--border)] bg-[var(--bg)]';
  };

  const shouldSpanFull = (projectId: string, hasDiagram?: boolean) => {
    if (hasDiagram) return true;
    if (filter === 'all' && (projectId === 'ouroboros' || projectId === 'dots')) return true;
    return false;
  };

  return (
    <div className="relative z-10 flex flex-col min-h-screen md:h-screen bg-[var(--bg)] text-[var(--text)] font-mono md:overflow-hidden">
      {/* Slim Waybar-Style Top Bar */}
      <header className="shrink-0 min-h-10 px-4 py-1.5 border-b border-[var(--border)] bg-[var(--surface)] flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-3 min-w-0">
          <span className="flex items-center gap-2 text-[var(--accent)] font-semibold tracking-wider">
            <BrandMark className="w-4 h-4 shrink-0" />
            <span>{PROFILE.handle}@bdu</span>
          </span>
          <span className="hidden sm:inline text-[var(--border-hover)]">|</span>
          <span className="hidden sm:inline text-[var(--text-muted)] truncate">
            pane:<span className="text-[var(--text)] ml-1.5">{activePane}</span>
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {/* Palette Switcher */}
          <div className="flex items-center gap-1" role="group" aria-label="Color Palette">
            {PALETTES.map((p) => {
              const active = palette === p.id;
              const swatch = mode === 'dark' ? p.dark : p.light;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setPalette(p.id)}
                  title={`Palette: ${p.label} (press T to cycle)`}
                  className={`flex items-center gap-1.5 px-2 py-0.5 border text-[11px] transition-colors cursor-pointer ${
                    active
                      ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--text)] font-medium'
                      : 'border-[var(--border)] bg-[var(--bg)] text-[var(--text-muted)] hover:text-[var(--text)] hover:border-[var(--border-hover)]'
                  }`}
                >
                  <span
                    className="w-2.5 h-2.5 border border-black/30 shrink-0"
                    style={{
                      background: `linear-gradient(135deg, ${swatch.bg} 45%, ${swatch.accent} 45%)`,
                    }}
                  />
                  <span className="hidden lg:inline">{p.label}</span>
                </button>
              );
            })}
          </div>

          {/* Dedicated Dark / Light Toggle */}
          <button
            type="button"
            onClick={toggleMode}
            title="Toggle Dark / Light Mode (press M)"
            className="flex items-center gap-1.5 px-2.5 py-0.5 border border-[var(--border)] bg-[var(--bg)] hover:border-[var(--accent)] text-[11px] text-[var(--text)] transition-colors cursor-pointer"
          >
            {mode === 'dark' ? (
              <Sun size={12} className="text-[var(--amber)]" />
            ) : (
              <Moon size={12} className="text-[var(--accent)]" />
            )}
            <span>{mode === 'dark' ? 'light' : 'dark'}</span>
          </button>

          <span className="hidden xl:inline text-[11px] text-[var(--text-muted)]">
            [1-4] · [t] · [m] · [c]
          </span>

          {clock && (
            <span className="hidden sm:inline text-xs text-[var(--text-muted)] tabular-nums">
              {clock}
            </span>
          )}
        </div>
      </header>

      {/* Main Tiled Workspace */}
      <div className="flex-1 flex flex-col md:flex-row gap-3.5 p-3.5 md:overflow-hidden">
        {/* Sidebar Column */}
        <aside className="w-full md:w-80 flex flex-col gap-3.5 md:h-full md:overflow-y-auto shrink-0">
          {/* Identity & Workspace Nav Pane */}
          <motion.div
            {...PANE_ANIM}
            className="border border-[var(--border)] bg-[var(--surface)] p-5 flex flex-col gap-5"
          >
            <div className="flex items-center justify-between border-b border-[var(--border)] pb-3">
              <span className="text-xs font-semibold tracking-[0.14em] text-[var(--accent)] uppercase">
                sys.info
              </span>
              <span className="flex items-center gap-1.5 text-[11px] text-[var(--sage)] font-medium">
                <span className="w-2 h-2 bg-[var(--sage)] animate-pulse" />
                ONLINE
              </span>
            </div>

            <div>
              <h1 className="text-xl font-semibold text-[var(--text)] tracking-tight leading-snug">
                {PROFILE.name}
              </h1>
              <p className="text-sm text-[var(--text-muted)] mt-1.5 font-sans leading-relaxed">
                {PROFILE.role}
              </p>

              <dl className="mt-4 space-y-2 text-xs border-t border-[var(--border)] pt-3.5">
                <div className="flex justify-between gap-2">
                  <dt className="text-[var(--text-muted)]">HANDLE</dt>
                  <dd className="text-[var(--accent)] font-medium">{PROFILE.handle}</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-[var(--text-muted)]">LOC</dt>
                  <dd className="text-[var(--text)]">{PROFILE.location}</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-[var(--text-muted)]">ENV</dt>
                  <dd className="text-[var(--text)]">{PROFILE.environment}</dd>
                </div>
              </dl>
            </div>

            {/* TWM Pane Jump Menu */}
            <nav
              aria-label="Workspace Panes"
              className="border-t border-[var(--border)] pt-3.5 flex flex-col gap-1.5"
            >
              {NAV_ITEMS.map((item) => {
                const isActive = activePane === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => jumpToPane(item.id)}
                    className={`w-full text-left px-3 py-2 text-[13px] flex items-center justify-between transition-colors cursor-pointer border ${
                      isActive
                        ? 'bg-[var(--accent-soft)] border-[var(--accent)] text-[var(--text)] font-medium'
                        : 'border-transparent text-[var(--text-muted)] hover:text-[var(--text)] hover:bg-[var(--surface-2)]'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <span className={isActive ? 'text-[var(--accent)]' : 'opacity-45'}>&gt;</span>
                      <span>{item.label}</span>
                    </span>
                    <span className="text-xs opacity-60">[{item.keyNum}]</span>
                  </button>
                );
              })}
            </nav>
          </motion.div>

          {/* Contact Links Pane */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="border border-[var(--border)] bg-[var(--surface)] p-5 flex-1 flex flex-col justify-between gap-4"
          >
            <div>
              <div className="flex items-center justify-between border-b border-[var(--border)] pb-3 mb-3.5">
                <span className="text-xs font-semibold tracking-[0.14em] text-[var(--text-muted)] uppercase">
                  links.sock
                </span>
                <Mail size={14} className="text-[var(--text-muted)]" />
              </div>

              <div className="flex flex-col gap-1.5 text-[13px]">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between px-2.5 py-2 border border-transparent hover:border-[var(--border-hover)] hover:bg-[var(--surface-2)] transition-colors"
                >
                  <span className="flex items-center gap-2.5 text-[var(--text-muted)] group-hover:text-[var(--text)]">
                    <Github size={15} />
                    <span>GitHub</span>
                  </span>
                  <span className="text-[var(--accent)] flex items-center gap-1">
                    {PROFILE.handle}
                    <ArrowUpRight size={13} />
                  </span>
                </a>

                <a
                  href={PROFILE.org}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between px-2.5 py-2 border border-transparent hover:border-[var(--border-hover)] hover:bg-[var(--surface-2)] transition-colors"
                >
                  <span className="flex items-center gap-2.5 text-[var(--text-muted)] group-hover:text-[var(--text)]">
                    <Building2 size={15} />
                    <span>Org</span>
                  </span>
                  <span className="text-[var(--accent)] flex items-center gap-1">
                    {PROFILE.orgLabel}
                    <ArrowUpRight size={13} />
                  </span>
                </a>

                <a
                  href={PROFILE.telegram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between px-2.5 py-2 border border-transparent hover:border-[var(--border-hover)] hover:bg-[var(--surface-2)] transition-colors"
                >
                  <span className="flex items-center gap-2.5 text-[var(--text-muted)] group-hover:text-[var(--text)]">
                    <Send size={15} />
                    <span>Telegram</span>
                  </span>
                  <span className="text-[var(--accent)] flex items-center gap-1">
                    {PROFILE.telegramHandle}
                    <ArrowUpRight size={13} />
                  </span>
                </a>

                <div className="flex items-center justify-between gap-1 px-2.5 py-1.5 border border-transparent hover:border-[var(--border-hover)] hover:bg-[var(--surface-2)] transition-colors">
                  <button
                    type="button"
                    onClick={() => setMailOpen(true)}
                    className="flex items-center justify-between gap-2 text-[var(--text-muted)] hover:text-[var(--text)] min-w-0 flex-1 py-0.5 cursor-pointer text-left"
                    title="Open message composer (C)"
                  >
                    <span className="flex items-center gap-2.5 min-w-0">
                      <Mail size={15} className="shrink-0" />
                      <span className="truncate">Email</span>
                    </span>
                    <span className="text-[11px] text-[var(--accent)] shrink-0">compose</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="shrink-0 px-1.5 py-0.5 text-xs text-[var(--accent)] hover:bg-[var(--accent-soft)] flex items-center gap-1 cursor-pointer transition-colors"
                    title="Copy email address"
                  >
                    {copiedEmail ? (
                      <>
                        <Check size={12} className="text-[var(--sage)]" />
                        <span className="text-[var(--sage)]">copied</span>
                      </>
                    ) : (
                      <Copy size={12} />
                    )}
                  </button>
                </div>
              </div>
            </div>

            <div className="border-t border-[var(--border)] pt-3 text-xs text-[var(--text-muted)] leading-relaxed">
              <span className="text-[var(--sage)] mr-1.5">●</span>
              {PROFILE.status}
            </div>
          </motion.div>
        </aside>

        {/* Main Scrollable Panes Column */}
        <main
          ref={mainRef}
          className="flex-1 flex flex-col gap-3.5 md:overflow-y-auto md:pr-1 scroll-smooth"
        >
          {/* Pane 01: Overview + Interactive Wired Node-Graph */}
          <motion.section
            id="overview"
            onClick={() => setActivePane('overview')}
            {...PANE_ANIM}
            className={`relative overflow-hidden border bg-[var(--surface)] p-6 sm:p-7 transition-colors shrink-0 ${paneBorder(
              'overview'
            )}`}
          >
            <NodeGraph theme={`${palette}-${mode}`} />

            <div className="absolute top-0 right-0 px-3 py-1 text-[11px] tracking-[0.14em] uppercase border-b border-l border-[var(--border)] bg-[var(--bg)] text-[var(--text-muted)] z-10">
              [01] overview
            </div>

            <div className="relative z-10 max-w-3xl">
              <p className="text-xs text-[var(--accent)] tracking-[0.14em] uppercase mb-2.5 font-medium">
                $ whoami
              </p>
              <h2 className="text-2xl sm:text-3xl font-semibold text-[var(--text)] tracking-tight leading-snug mb-3.5">
                Security-focused systems builder &amp; web engineer.
              </h2>
              <p className="font-sans text-[15px] text-[var(--text-muted)] leading-relaxed max-w-2xl">
                {PROFILE.bio}
              </p>

              <div className="mt-5 flex flex-wrap gap-2.5 text-xs">
                <span className="px-3 py-1.5 border border-[var(--border)] bg-[var(--bg)]/90 text-[var(--text)]">
                  BSc Cybersecurity · BDU (4th Yr)
                </span>
                <span className="px-3 py-1.5 border border-[var(--border)] bg-[var(--bg)]/90 text-[var(--text)]">
                  Former INSA Intern
                </span>
                <span className="px-3 py-1.5 border border-[var(--border)] bg-[var(--bg)]/90 text-[var(--text-muted)]">
                  Threat Detection · Linux · Web
                </span>
              </div>
            </div>
          </motion.section>

          {/* Pane 02: Selected Work / Projects */}
          <motion.section
            id="projects"
            onClick={() => setActivePane('projects')}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className={`relative border bg-[var(--surface)] p-6 sm:p-7 transition-colors shrink-0 ${paneBorder(
              'projects'
            )}`}
          >
            <div className="absolute top-0 right-0 px-3 py-1 text-[11px] tracking-[0.14em] uppercase border-b border-l border-[var(--border)] bg-[var(--bg)] text-[var(--text-muted)]">
              [02] projects/
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[var(--border)] pb-4 mb-5 pr-24">
              <div className="flex items-center gap-2 text-[var(--accent)]">
                <FolderGit2 size={16} />
                <h2 className="text-sm font-semibold tracking-[0.14em] uppercase">
                  Selected Work ({filteredProjects.length})
                </h2>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {FILTERS.map((f) => {
                  const active = filter === f.id;
                  return (
                    <button
                      key={f.id}
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setFilter(f.id);
                      }}
                      className={`px-3 py-1 text-xs uppercase tracking-[0.12em] border transition-colors cursor-pointer ${
                        active
                          ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--text)] font-medium'
                          : 'border-[var(--border)] bg-[var(--bg)] text-[var(--text-muted)] hover:text-[var(--text)]'
                      }`}
                    >
                      {f.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-3.5">
              <AnimatePresence mode="popLayout">
                {filteredProjects.map((project) => (
                  <motion.article
                    key={project.id}
                    layout
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.22 }}
                    className={`border border-[var(--border)] bg-[var(--surface-2)] p-5 flex flex-col justify-between hover:border-[var(--border-hover)] transition-colors ${
                      shouldSpanFull(project.id, project.hasDiagram) ? 'xl:col-span-2' : ''
                    }`}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3 mb-2.5">
                        <div className="flex items-baseline gap-2.5 min-w-0">
                          <span className="text-xs text-[var(--accent)] font-semibold shrink-0">
                            {project.index}
                          </span>
                          <h3 className="text-base font-semibold text-[var(--text)] leading-snug">
                            {project.title}
                          </h3>
                        </div>
                        <span
                          className={`shrink-0 px-2.5 py-0.5 text-[11px] uppercase tracking-wider border font-medium ${statusTone(
                            project.status
                          )}`}
                        >
                          {project.status}
                        </span>
                      </div>

                      <p className="font-sans text-sm text-[var(--text-muted)] leading-relaxed max-w-3xl">
                        {project.summary}
                      </p>

                      {project.details && (
                        <p className="mt-2.5 text-xs text-[var(--accent)] flex items-center gap-1.5">
                          <GitBranch size={13} />
                          <span>{project.details}</span>
                        </p>
                      )}

                      {project.hasDiagram && (
                        <div className="mt-3.5">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setShowDiagram((s) => !s);
                            }}
                            className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.12em] text-[var(--accent)] hover:underline cursor-pointer"
                          >
                            {showDiagram ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                            <span>{showDiagram ? 'Hide Architecture' : 'Show Architecture'}</span>
                          </button>
                          {showDiagram && <ThesisDiagram />}
                        </div>
                      )}
                    </div>

                    <div className="mt-4 pt-3.5 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap gap-1.5">
                        {project.stack.map((tech) => (
                          <span
                            key={tech}
                            className="px-2 py-0.5 text-xs bg-[var(--bg)] border border-[var(--border)] text-[var(--text-muted)]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center gap-4 text-xs font-medium">
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-1 text-[var(--sage)] hover:underline"
                          >
                            <span>Live</span>
                            <ArrowUpRight size={14} />
                          </a>
                        )}
                        {project.repoUrl && (
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-1 text-[var(--accent)] hover:underline"
                          >
                            <span>Source</span>
                            <ArrowUpRight size={14} />
                          </a>
                        )}
                      </div>
                    </div>
                  </motion.article>
                ))}
              </AnimatePresence>
            </div>
          </motion.section>

          {/* Bottom Split: Experience Log + Technical Stack & Certificates */}
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-3.5 shrink-0 pb-2">
            {/* Pane 03: Experience & Education */}
            <motion.section
              id="experience"
              onClick={() => setActivePane('experience')}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className={`relative border bg-[var(--surface)] p-6 sm:p-7 transition-colors ${paneBorder(
                'experience'
              )}`}
            >
              <div className="absolute top-0 right-0 px-3 py-1 text-[11px] tracking-[0.14em] uppercase border-b border-l border-[var(--border)] bg-[var(--bg)] text-[var(--text-muted)]">
                [03] experience.log
              </div>

              <div className="flex items-center gap-2 border-b border-[var(--border)] pb-3.5 mb-5 text-[var(--accent)]">
                <Briefcase size={15} />
                <h2 className="text-sm font-semibold tracking-[0.14em] uppercase">
                  Experience &amp; Education
                </h2>
              </div>

              <ol className="space-y-5">
                {EXPERIENCE.map((item) => (
                  <li
                    key={item.title}
                    className="border-l-2 border-[var(--border)] pl-4 hover:border-[var(--accent)] transition-colors"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-sm font-semibold text-[var(--text)]">{item.title}</h3>
                      <span className="text-xs text-[var(--accent)] tabular-nums font-medium">
                        {item.period}
                      </span>
                    </div>
                    <p className="text-xs text-[var(--text-muted)] mt-0.5">{item.org}</p>
                    <p className="font-sans text-sm text-[var(--text-muted)] mt-1.5 leading-relaxed">
                      {item.note}
                    </p>
                  </li>
                ))}
              </ol>
            </motion.section>

            {/* Pane 04: Environment, Stack & Verified Coursework/Labs */}
            <motion.section
              id="stack"
              onClick={() => setActivePane('stack')}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className={`relative border bg-[var(--surface)] p-6 sm:p-7 transition-colors flex flex-col justify-between gap-6 ${paneBorder(
                'stack'
              )}`}
            >
              <div className="absolute top-0 right-0 px-3 py-1 text-[11px] tracking-[0.14em] uppercase border-b border-l border-[var(--border)] bg-[var(--bg)] text-[var(--text-muted)]">
                [04] stack.conf
              </div>

              <div>
                <div className="flex items-center gap-2 border-b border-[var(--border)] pb-3.5 mb-5 text-[var(--accent)]">
                  <Cpu size={15} />
                  <h2 className="text-sm font-semibold tracking-[0.14em] uppercase">
                    Working Stack
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  {CAPABILITIES.map((col) => (
                    <div key={col.group} className="space-y-2.5">
                      <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent)] border-b border-[var(--border)] pb-1.5">
                        {col.group}
                      </h3>
                      <ul className="space-y-2 text-[13px] text-[var(--text-muted)]">
                        {col.items.map((tool) => (
                          <li key={tool} className="flex items-start gap-2 leading-snug">
                            <span className="text-[var(--accent)]/60 select-none">-</span>
                            <span className="text-[var(--text)]/95">{tool}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* Certificates & Labs */}
              <div className="border-t border-[var(--border)] pt-5">
                <div className="flex items-center gap-2 mb-3.5 text-[var(--amber)]">
                  <Award size={15} />
                  <h3 className="text-xs font-semibold tracking-[0.14em] uppercase">
                    Certificates
                  </h3>
                </div>

                <div className="space-y-2">
                  {CREDENTIALS.map((cred) => (
                    <a
                      key={cred.title}
                      href={cred.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="group flex items-center justify-between gap-3 border border-[var(--border)] bg-[var(--surface-2)] px-3.5 py-2.5 hover:border-[var(--accent)] transition-colors"
                    >
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-[var(--text)] group-hover:text-[var(--accent)] transition-colors truncate">
                          {cred.title}
                        </p>
                        <p className="text-[11px] text-[var(--text-muted)] mt-0.5 truncate">
                          {cred.issuer} · <span className="opacity-80">{cred.meta}</span>
                        </p>
                      </div>
                      <span className="shrink-0 inline-flex items-center gap-1 text-[11px] text-[var(--accent)] opacity-80 group-hover:opacity-100">
                        <span>Verify</span>
                        <ArrowUpRight size={13} />
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            </motion.section>
          </div>
        </main>
      </div>

      <MailComposerModal
        open={mailOpen}
        onClose={() => setMailOpen(false)}
        personalEmail={PROFILE.email}
        agencyEmail="codegeez.team@gmail.com"
      />
    </div>
  );
}
