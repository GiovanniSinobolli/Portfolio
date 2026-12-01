'use client';

import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { BackButton } from '@/components/PageUi';
import type { Social } from '@/types/content';
import styles from './contact.module.css';

type Status = 'idle' | 'sending' | 'sent' | 'error';

const empty = { name: '', email: '', message: '', website: '' };

export default function ContactPage() {
  const router = useRouter();
  const [form, setForm] = useState(empty);
  const [status, setStatus] = useState<Status>('idle');
  const [socials, setSocials] = useState<Social[]>([]);

  useEffect(() => {
    fetch('/api/content?c=socials')
      .then((res) => (res.ok ? res.json() : []))
      .then(setSocials)
      .catch(() => {});
  }, []);

  const update =
    (key: keyof typeof empty) => (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [key]: e.target.value }));

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('sending');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error('Request failed');
      setForm(empty);
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  };

  return (
    <>
      <BackButton onBack={() => router.push('/menu')} />

      <motion.main
        className={styles.page}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <div className={styles.card}>
          <h1>Contact</h1>
          <p className={styles.intro}>
            Have a question, an opportunity, or just want to say hi? Send me a message.
          </p>

          <form onSubmit={onSubmit}>
            <label className={styles.field}>
              Name
              <input value={form.name} onChange={update('name')} maxLength={100} required />
            </label>

            <label className={styles.field}>
              Email
              <input
                type="email"
                value={form.email}
                onChange={update('email')}
                maxLength={200}
                required
              />
            </label>

            <label className={styles.field}>
              Message
              <textarea
                value={form.message}
                onChange={update('message')}
                maxLength={2000}
                required
              />
            </label>

            <div className={styles.hp} aria-hidden="true">
              <label>
                Website
                <input
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.website}
                  onChange={update('website')}
                />
              </label>
            </div>

            <button className={styles.submit} type="submit" disabled={status === 'sending'}>
              {status === 'sending' ? 'Sending...' : 'Send message'}
            </button>

            {status === 'sent' && <p className={styles.ok}>Message sent, thank you!</p>}
            {status === 'error' && (
              <p className={styles.err}>
                Something went wrong. Please try again or use the links below.
              </p>
            )}
          </form>

          {socials.length > 0 && (
            <ul className={styles.links}>
              {socials.map((s) => (
                <li key={s.slug}>
                  <a href={s.url} target="_blank" rel="noopener noreferrer">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </motion.main>
    </>
  );
}