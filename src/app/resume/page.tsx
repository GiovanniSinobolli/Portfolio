'use client';

import { useCallback, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import type { Resume } from '@/types/resume';
import styles from './resume.module.css';

const line = (...parts: (string | undefined)[]) => parts.filter(Boolean).join(' | ');

export default function ResumePage() {
  const router = useRouter();
  const [resume, setResume] = useState<Resume | null>(null);
  const [error, setError] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [viewing, setViewing] = useState(false);

  useEffect(() => {
    fetch('/api/resume')
      .then((res) => {
        if (!res.ok) throw new Error('Request failed');
        return res.json();
      })
      .then(setResume)
      .catch(() => setError(true));
  }, []);

  const goBack = useCallback(() => {
    if (viewing) setViewing(false);
    else if (menuOpen) setMenuOpen(false);
    else router.push('/menu');
  }, [viewing, menuOpen, router]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') goBack();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [goBack]);

  const download = () => {
    if (!resume) return;
    const a = document.createElement('a');
    a.href = resume.pdfUrl;
    a.download = 'Giovanni_Sinobolli_Resume.pdf';
    document.body.appendChild(a);
    a.click();
    a.remove();
  };

  if (error) return <main className={styles.message}>Could not load the resume.</main>;
  if (!resume) return <main className={styles.message}>Loading...</main>;

  return (
    <>
      <button className={styles.back} onClick={goBack}>
        ← Back
      </button>

      <motion.main
        className={styles.page}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <article className={styles.sheet}>
          <header className={styles.header}>
            <h1>{resume.name}</h1>
            <p className={styles.contact}>
              {resume.location} | {resume.phone} |{' '}
              <a href={`mailto:${resume.email}`}>{resume.email}</a> |{' '}
              <a href={`https://${resume.linkedin}`} target="_blank" rel="noopener noreferrer">
                {resume.linkedin}
              </a>
            </p>
          </header>

          <section>
            <h2>Professional Summary</h2>
            <p>{resume.summary}</p>
          </section>

          <section>
            <h2>Skills</h2>
            <ul>
              {resume.skills.map((s) => (
                <li key={s.label}>
                  <strong>{s.label}:</strong> {s.items}
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2>Experience</h2>
            {resume.experience.map((e) => (
              <div key={`${e.title}-${e.company}`} className={styles.entry}>
                <h3>{line(e.title, e.company, e.location)}</h3>
                <p className={styles.meta}>{line(e.period, e.description)}</p>
                <ul>
                  {e.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
            <div className={styles.entry}>
              <h3>Additional Experience</h3>
              <ul>
                {resume.additional.map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ul>
            </div>
          </section>

          <section>
            <h2>Projects</h2>
            {resume.projects.map((p) => (
              <div key={p.name} className={styles.entry}>
                <h3>
                  {p.name} | {p.stack}
                  {p.url && (
                    <>
                      {' | '}
                      <a href={p.url} target="_blank" rel="noopener noreferrer">
                        {p.url.replace(/^https?:\/\//, '').replace(/\/$/, '')}
                      </a>
                    </>
                  )}
                </h3>
                <ul>
                  {p.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </section>

          <section>
            <h2>Education</h2>
            {resume.education.map((ed) => (
              <p key={ed.title} className={styles.educationLine}>
                {line(ed.title, ed.school, ed.period, ed.note)}
              </p>
            ))}
          </section>

          <section>
            <h2>Languages</h2>
            <p>{resume.languages}</p>
          </section>
        </article>
      </motion.main>

      {menuOpen && <div className={styles.backdrop} onClick={() => setMenuOpen(false)} />}

      <div className={styles.fab}>
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              className={styles.menu}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.15 }}
            >
              <button
                className={styles.menuItem}
                onClick={() => {
                  setMenuOpen(false);
                  setViewing(true);
                }}
              >
                👁️ View PDF
              </button>
              <button
                className={styles.menuItem}
                onClick={() => {
                  setMenuOpen(false);
                  download();
                }}
              >
                ⬇️ Download PDF
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        <button
          className={styles.fabButton}
          onClick={() => setMenuOpen((o) => !o)}
          aria-expanded={menuOpen}
        >
          📄 Resume PDF
        </button>
      </div>

      {viewing && (
        <div className={styles.overlay} onClick={() => setViewing(false)}>
          <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
            <button className={styles.close} onClick={() => setViewing(false)} aria-label="Close">
              ✕
            </button>
            <iframe className={styles.frame} src={resume.pdfUrl} title="Resume PDF" />
            <a className={styles.button} href={resume.pdfUrl} download="Giovanni_Sinobolli_Resume.pdf">
              Download PDF
            </a>
          </div>
        </div>
      )}
    </>
  );
}