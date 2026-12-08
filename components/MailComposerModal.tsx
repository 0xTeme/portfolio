'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Mail, Send, Copy, Check, ExternalLink, ChevronDown } from 'lucide-react';

interface MailComposerModalProps {
  open: boolean;
  onClose: () => void;
  personalEmail: string;
  agencyEmail: string;
}

type TopicId = 'security' | 'project' | 'collab' | 'general';

const TOPICS: {
  id: TopicId;
  label: string;
  prefix: string;
  target: 'personal' | 'agency';
  placeholder: string;
}[] = [
  {
    id: 'security',
    label: 'Cybersecurity Role / Internship',
    prefix: '[Security]',
    target: 'personal',
    placeholder: 'Role details, team, timeline, or security area...',
  },
  {
    id: 'project',
    label: 'Web / Software Project (Code Geez)',
    prefix: '[Code Geez]',
    target: 'agency',
    placeholder: 'What you want built, rough timeline, and any references...',
  },
  {
    id: 'collab',
    label: 'Open-Source / Technical Collaboration',
    prefix: '[Collab]',
    target: 'personal',
    placeholder: 'Repo, idea, or problem you want to work on together...',
  },
  {
    id: 'general',
    label: 'General Inquiry',
    prefix: '[Inquiry]',
    target: 'personal',
    placeholder: 'Write your message here...',
  },
];

export default function MailComposerModal({
  open,
  onClose,
  personalEmail,
  agencyEmail,
}: MailComposerModalProps) {
  const [topicId, setTopicId] = useState<TopicId>('security');
  const [senderName, setSenderName] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);

  const selectRef = useRef<HTMLSelectElement | null>(null);

  useEffect(() => {
    if (open) {
      const id = window.setTimeout(() => selectRef.current?.focus(), 60);
      return () => window.clearTimeout(id);
    }
  }, [open]);

  const activeTopic = TOPICS.find((t) => t.id === topicId) ?? TOPICS[0];
  const recipient = activeTopic.target === 'agency' ? agencyEmail : personalEmail;

  const fullSubject = `${activeTopic.prefix} ${subject.trim() || activeTopic.label}`;
  const fullBody = [
    message.trim() || '(Write your message here)',
    senderName.trim() ? `\n— ${senderName.trim()}` : '',
  ]
    .filter(Boolean)
    .join('\n');

  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    recipient
  )}&su=${encodeURIComponent(fullSubject)}&body=${encodeURIComponent(fullBody)}`;

  const mailtoUrl = `mailto:${recipient}?subject=${encodeURIComponent(
    fullSubject
  )}&body=${encodeURIComponent(fullBody)}`;

  const handleCopyDraft = () => {
    const draft = `To: ${recipient}\nSubject: ${fullSubject}\n\n${fullBody}`;
    navigator.clipboard?.writeText(draft).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="compose-mail-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.985 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg border border-[var(--accent)] bg-[var(--surface)] text-[var(--text)] font-mono shadow-2xl"
          >
            {/* Floating TWM Title Bar */}
            <div className="flex items-center justify-between px-4 py-2.5 border-b border-[var(--border)] bg-[var(--bg)]">
              <div className="flex items-center gap-2 text-xs">
                <Mail size={14} className="text-[var(--accent)]" />
                <span
                  id="compose-mail-title"
                  className="font-semibold tracking-[0.12em] uppercase text-[var(--text)]"
                >
                  compose.mail
                </span>
                <span className="text-[10px] px-1.5 py-0.5 border border-[var(--accent)]/40 bg-[var(--accent-soft)] text-[var(--accent)] uppercase tracking-wider">
                  float
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="flex items-center gap-1.5 text-[11px] text-[var(--text-muted)] hover:text-[var(--text)] px-1.5 py-0.5 border border-transparent hover:border-[var(--border-hover)] cursor-pointer transition-colors"
                title="Close (Esc)"
              >
                <span className="hidden sm:inline">[esc]</span>
                <X size={14} />
              </button>
            </div>

            {/* Composer Form */}
            <div className="p-5 space-y-4">
              {/* Auto-routed Recipient Readout */}
              <div className="flex items-center justify-between gap-2 px-3 py-2 border border-[var(--border)] bg-[var(--surface-2)] text-xs">
                <span className="text-[var(--text-muted)] uppercase tracking-wider shrink-0">
                  TO:
                </span>
                <span className="text-[var(--accent)] truncate font-medium">{recipient}</span>
                <span className="text-[10px] uppercase tracking-wider text-[var(--text-muted)] shrink-0">
                  {activeTopic.target === 'agency' ? 'studio' : 'direct'}
                </span>
              </div>

              {/* Topic Dropdown */}
              <div className="space-y-1.5">
                <label
                  htmlFor="mail-topic"
                  className="block text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)]"
                >
                  Topic
                </label>
                <div className="relative">
                  <select
                    ref={selectRef}
                    id="mail-topic"
                    value={topicId}
                    onChange={(e) => setTopicId(e.target.value as TopicId)}
                    className="w-full appearance-none border border-[var(--border)] bg-[var(--bg)] px-3 py-2.5 pr-9 text-sm text-[var(--text)] focus:border-[var(--accent)] focus:outline-none cursor-pointer"
                  >
                    {TOPICS.map((t) => (
                      <option key={t.id} value={t.id} className="bg-[var(--bg)] text-[var(--text)]">
                        {t.label}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    size={15}
                    className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
                  />
                </div>
              </div>

              {/* Name + Subject */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label
                    htmlFor="mail-name"
                    className="block text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)]"
                  >
                    Your Name
                  </label>
                  <input
                    id="mail-name"
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Optional"
                    className="w-full border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--text)] placeholder:text-[var(--text-muted)]/60 focus:border-[var(--accent)] focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="mail-subject"
                    className="block text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)]"
                  >
                    Subject
                  </label>
                  <input
                    id="mail-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder={activeTopic.label}
                    className="w-full border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--text)] placeholder:text-[var(--text-muted)]/60 focus:border-[var(--accent)] focus:outline-none"
                  />
                </div>
              </div>

              {/* Message Body */}
              <div className="space-y-1.5">
                <label
                  htmlFor="mail-body"
                  className="block text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)]"
                >
                  Message
                </label>
                <textarea
                  id="mail-body"
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={activeTopic.placeholder}
                  className="w-full resize-none border border-[var(--border)] bg-[var(--bg)] px-3 py-2.5 text-sm font-sans leading-relaxed text-[var(--text)] placeholder:text-[var(--text-muted)]/60 focus:border-[var(--accent)] focus:outline-none"
                />
              </div>

              {/* Action Bar */}
              <div className="pt-2 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-2.5">
                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href={gmailUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-3.5 py-2 border border-[var(--accent)] bg-[var(--accent-soft)] text-xs font-semibold uppercase tracking-wider text-[var(--text)] hover:bg-[var(--accent)] hover:text-[var(--bg)] transition-colors"
                  >
                    <Send size={13} />
                    <span>Open in Gmail</span>
                    <ExternalLink size={12} />
                  </a>

                  <a
                    href={mailtoUrl}
                    className="inline-flex items-center gap-1.5 px-3 py-2 border border-[var(--border)] bg-[var(--bg)] text-xs uppercase tracking-wider text-[var(--text-muted)] hover:text-[var(--text)] hover:border-[var(--border-hover)] transition-colors"
                  >
                    <span>Mail App</span>
                  </a>
                </div>

                <button
                  type="button"
                  onClick={handleCopyDraft}
                  className="inline-flex items-center gap-1.5 px-3 py-2 border border-[var(--border)] bg-[var(--bg)] text-xs uppercase tracking-wider text-[var(--text-muted)] hover:text-[var(--text)] hover:border-[var(--accent)] cursor-pointer transition-colors"
                >
                  {copied ? (
                    <>
                      <Check size={13} className="text-[var(--sage)]" />
                      <span className="text-[var(--sage)]">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy size={13} />
                      <span>Copy Draft</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
