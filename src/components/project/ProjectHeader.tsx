import React from 'react';
import { Github, type LucideIcon } from 'lucide-react';
import { useThemeColors } from '../../hooks/useThemeColors';
import { projects } from '../../data/projects';
import ProjectCover from './ProjectCover';

interface ProjectHeaderProps {
  icon: string;
  title: string;
  subtitle: string;
  githubUrl?: string;
  features: {
    icon: LucideIcon;
    title: string;
    description: string;
  }[];
}

const ProjectHeader: React.FC<ProjectHeaderProps> = ({ 
  icon, 
  title, 
  subtitle, 
  githubUrl, 
  features 
}) => {
  const themeColors = useThemeColors();

  const project = projects.find((p) => p.name === title);

  return (
    <div className="mb-8">
      {project ? (
        <div style={{ marginBottom: 32 }}>
          <ProjectCover project={project} eager />
        </div>
      ) : (
        <img src={icon} alt="" className="w-24 h-24 rounded-lg mb-6" width="96" height="96" />
      )}
      <p className="dm-meta" style={{ fontSize: '1rem', fontWeight: 600, marginBottom: 8 }}>{title}</p>
      <h1 className="dm-display" style={{ fontSize: 'clamp(2.6rem, 6vw, 4.6rem)', marginBottom: 16 }}>
        {project ? project.result : title}
      </h1>
      <p className="dm-lede">{subtitle}</p>
      {githubUrl && (
        <div className="flex gap-4 mt-6">
          <a
            href={githubUrl}
            target="_blank"
            aria-label="View source code on GitHub (opens in new tab)"
            rel="noopener noreferrer"
            className="dm-btn dm-btn--explore"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
            View the code
          </a>
        </div>
      )}

      <div className="dm-card" style={{ marginTop: 40 }}>
        <h2 className="dm-h3">What I did</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div key={index} className="flex items-start gap-3">
                <Icon className="h-5 w-5 mt-1 flex-shrink-0" style={{ color: themeColors.colors.pink[300] }} aria-hidden="true" />
                <div>
                  <h3 className="font-semibold" style={{ color: 'var(--ink)' }}>{feature.title}</h3>
                  <p className="text-sm" style={{ color: 'var(--ink-soft)' }}>{feature.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default ProjectHeader;
