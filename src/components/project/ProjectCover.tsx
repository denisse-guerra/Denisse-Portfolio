import type { Project } from '../../data/projects';

/** The one 16:9 media frame used on cards and detail pages, with the category and "New" labels on top. */
const ProjectCover = ({ project, eager = false }: { project: Project; eager?: boolean }) => {
  const Cover = project.cover;
  return (
    <div className="dm-media">
      {typeof Cover === 'string' ? (
        <img src={Cover} alt={project.coverAlt} loading={eager ? 'eager' : 'lazy'} width={1600} height={900} />
      ) : (
        <Cover />
      )}
      <div className="dm-tags">
        <span className="dm-tag">{project.category}</span>
        {project.isNew && <span className="dm-tag dm-tag--new">New</span>}
      </div>
    </div>
  );
};

export default ProjectCover;
