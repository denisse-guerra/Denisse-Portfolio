import { Link } from 'react-router-dom';
import { projects, type Project } from '../../data/projects';
import ProjectCover from '../project/ProjectCover';

const ProjectCard = ({ project, feature = false }: { project: Project; feature?: boolean }) => (
  <article className={`dm-card${feature ? ' dm-card--feature' : ''}`} aria-labelledby={`card-${project.slug}`}>
    <ProjectCover project={project} eager />
    <div className="dm-card-body">
      <h3 id={`card-${project.slug}`} className="dm-card-title">{project.result}</h3>
      <Link to={`/projects/${project.slug}`} className="dm-btn dm-btn--act" aria-label={`Read the case study: ${project.name}`}>
        Read the case study
      </Link>
    </div>
  </article>
);

const Projects = () => {
  const featured = projects.filter((p) => p.featured);
  const more = projects.filter((p) => !p.featured);
  const [lead, ...rest] = featured;

  return (
    <section id="projects" className="dm-section" aria-labelledby="work-heading">
      <div className="dm-wrap">
        <h2 id="work-heading" className="dm-h2" style={{ marginBottom: 12 }}>Featured work</h2>
        <p className="dm-lede" style={{ marginBottom: 32 }}>
          Three projects for teams handling health data and government systems.
        </p>

        <div className="grid gap-5" style={{ maxWidth: 960 }}>
          <ProjectCard project={lead} feature />
          <div className="grid gap-5 md:grid-cols-2">
            {rest.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
        </div>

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
