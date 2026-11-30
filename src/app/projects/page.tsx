'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import Roulette, { RouletteItem } from '@/components/Roulette';
import type { Project } from '@/types/projects';
import styles from './projects.module.css';

type Panel = 'about' | 'gallery' | 'unavailable' | null;

const optionItems: RouletteItem[] = [
  { label: 'Project Link', icon: '🔗' },
  { label: 'About the Project', icon: '📖' },
  { label: 'GitHub', icon: '🐙' },
  { label: 'Gallery', icon: '🖼️' },
];

export default function ProjectsPage() {
  const router = useRouter();
  const [projects, setProjects] = useState<Project[] | null>(null);
  const [error, setError] = useState(false);
  const [selected, setSelected] = useState<Project | null>(null);
  const [panel, setPanel] = useState<Panel>(null);
  const [unavailable, setUnavailable] = useState('');

  useEffect(() => {
    fetch('/api/projects')
      .then((res) => {
        if (!res.ok) throw new Error('Request failed');
        return res.json();
      })
      .then(setProjects)
      .catch(() => setError(true));
  }, []);

  const projectItems = useMemo<RouletteItem[]>(
    () => (projects ? projects.map((p) => ({ label: p.name, icon: p.icon })) : []),
    [projects]
  );

  const goBack = useCallback(() => {
    if (panel) setPanel(null);
    else if (selected) setSelected(null);
    else router.push('/menu');
  }, [panel, selected, router]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') goBack();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [goBack]);

  const openLink = (url: string | undefined, message: string) => {
    if (url) {
      window.open(url, '_blank', 'noopener,noreferrer');
    } else {
      setUnavailable(message);
      setPanel('unavailable');
    }
  };

  const onSelectProject = (item: RouletteItem) => {
    const i = projectItems.indexOf(item);
    if (projects && i >= 0) setSelected(projects[i]);
  };

  const onSelectOption = (item: RouletteItem) => {
    if (!selected || panel) return;
    switch (optionItems.indexOf(item)) {
      case 0:
        openLink(selected.projectUrl, "This project doesn't have a public link yet.");
        break;
      case 1:
        setPanel('about');
        break;
      case 2:
        openLink(
          selected.githubUrl,
          "This repository isn't public, or the link hasn't been added yet."
        );
        break;
      case 3:
        setPanel('gallery');
        break;
    }
  };

  if (error) return <main className={styles.message}>Could not load projects.</main>;
  if (!projects) return <main className={styles.message}>Loading...</main>;

  return (
    <>
      <button className={styles.back} onClick={goBack}>
        ← Back
      </button>

      {!selected ? (
        <>
          <Roulette key="projects" title="Projects" items={projectItems} onSelect={onSelectProject} />
          <p className={styles.note}>
            Most of my earlier projects were college assignments. They helped me learn a lot, but I
            can&apos;t share them publicly because they contain sensitive information about me, my
            classmates and the college. This portfolio is updated regularly: whenever I finish a
            new public project, it is pulled from GitHub and added here.
          </p>
        </>
      ) : (
        <Roulette
          key={selected.slug}
          title={selected.status === 'wip' ? `${selected.name} · Work in progress` : selected.name}
          items={optionItems}
          onSelect={onSelectOption}
        />
      )}

      {panel && selected && (
        <div className={styles.overlay} onClick={() => setPanel(null)}>
          <div className={styles.panel} onClick={(e) => e.stopPropagation()}>
            <button className={styles.close} onClick={() => setPanel(null)} aria-label="Close">
              ✕
            </button>

            {panel === 'about' && (
              <>
                <h2>{selected.name}</h2>
                <span className={styles.badge}>
                  {selected.status === 'wip' ? 'Work in progress' : 'Live'}
                </span>
                <p className={styles.about}>{selected.about}</p>
                <ul className={styles.stack}>
                  {selected.stack.map((tech) => (
                    <li key={tech}>{tech}</li>
                  ))}
                </ul>
              </>
            )}

            {panel === 'gallery' && (
              <>
                <h2>{selected.name} · Gallery</h2>
                <div className={styles.grid}>
                  {selected.gallery.map((g, i) => (
                    <figure key={`${i}-${g.src}`}>
                      <img src={g.src} alt={g.caption} />
                      <figcaption>{g.caption}</figcaption>
                    </figure>
                  ))}
                </div>
              </>
            )}

            {panel === 'unavailable' && <p>{unavailable}</p>}
          </div>
        </div>
      )}
    </>
  );
}