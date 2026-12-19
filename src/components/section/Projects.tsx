import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { projects, type Project } from '../../data/projects';
import ProjectCover from '../project/ProjectCover';
import { AnimatedCard } from '../ui/animated-card';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

const useIsWide = () => {
  const query = '(min-width: 900px)';
  const [wide, setWide] = useState(() => typeof window !== 'undefined' && window.matchMedia(query).matches);
  useEffect(() => {
    const mql = window.matchMedia(query);
    const onChange = () => setWide(mql.matches);
    mql.addEventListener('change', onChange);
    return () => mql.removeEventListener('change', onChange);
  }, []);
  return wide;
};

const CardContent = ({ project, active }: { project: Project; active: boolean }) => (
  <>
    <ProjectCover project={project} eager />
    <h3 className="dm-card-title">{project.result}</h3>
    <div>
      <Link
        to={`/projects/${project.slug}`}
        className="dm-btn dm-btn--act"
        tabIndex={active ? 0 : -1}
        aria-hidden={!active}
        style={{ pointerEvents: active ? 'auto' : 'none' }}
        onClick={(e) => e.stopPropagation()}
        aria-label={`Read the case study: ${project.name}`}
      >
        Read the case study
      </Link>
    </div>
  </>
);

// Fanned positions: left, front, right. Animated by framer-motion so the tilt and the fan don't fight over transform.
const fan = [
  { x: '-58%', y: '8%', rotate: -8, zIndex: 0 },
  { x: '0%', y: '-4%', rotate: 0, zIndex: 20 },
  { x: '58%', y: '8%', rotate: 8, zIndex: 10 },
];

const Projects = () => {
  const isWide = useIsWide();
  // Lead project (first in the data) starts in front, the other two fan out behind it.
  const [cards, setCards] = useState(() => {
    const [lead, second, third] = projects.filter((p) => p.featured);
    return [second, lead, third];
  });
  const more = projects.filter((p) => !p.featured);

  const bringToFront = (index: number) => {
    if (index === 1) return;
    const next = [...cards];
    const [picked] = next.splice(index, 1);
    next.splice(1, 0, picked);
    setCards(next);
  };

  return (
    <section id="projects" className="dm-section" aria-labelledby="work-heading">
      <div className="dm-wrap">
        <h2 id="work-heading" className="dm-h2" style={{ marginBottom: 12 }}>Featured work</h2>
        <p className="dm-lede" style={{ marginBottom: 32 }}>
          Three projects for teams handling health data and government systems.
          {isWide && ' Pick a card to bring it forward.'}
        </p>

        {isWide ? (
          <div className="relative w-full" style={{ height: 560, perspective: '1000px' }}>
            {cards.map((p, index) => {
              const active = index === 1;
              return (
                <motion.div
                  key={p.slug}
                  className="absolute left-0 right-0 top-6 mx-auto"
                  style={{ width: 440, zIndex: fan[index].zIndex }}
                  initial={false}
                  animate={{ x: fan[index].x, y: fan[index].y, rotate: fan[index].rotate }}
                  transition={{ type: 'spring', stiffness: 260, damping: 28 }}
                >
                  <AnimatedCard
                    onClick={() => bringToFront(index)}
                    onKeyDown={(e) => {
                      if (!active && (e.key === 'Enter' || e.key === ' ')) {
                        e.preventDefault();
                        bringToFront(index);
                      }
                    }}
                    tabIndex={active ? -1 : 0}
                    ariaLabel={active ? undefined : `Bring forward: ${p.result}`}
                    className={cn(!active && 'cursor-pointer')}
                  >
                    <CardContent project={p} active={active} />
                  </AnimatedCard>
                </motion.div>
              );
            })}
          </div>
        ) : (
          <div className="grid gap-5">
            {cards.map((p) => (
              <AnimatedCard key={p.slug}>
                <CardContent project={p} active />
              </AnimatedCard>
            ))}
          </div>
        )}

        <p className="dm-meta" style={{ marginTop: 40, fontSize: '1rem' }}>
          More work:{' '}
          {more.map((p, i) => (
            <span key={p.slug}>
              <Link to={`/projects/${p.slug}`} className="dm-link-explore">{p.name}</Link>
              {i < more.length - 1 ? ', ' : ''}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
};

export default Projects;
