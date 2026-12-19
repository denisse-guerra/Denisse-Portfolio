import React from 'react';

interface ProjectSectionProps {
  title: string;
  children: React.ReactNode;
  className?: string;
}

const ProjectSection: React.FC<ProjectSectionProps> = ({ title, children, className = '' }) => (
  <section className={`${className}`} style={{ borderTop: '1px solid var(--plum-line)', padding: '40px 0', maxWidth: '72ch' }}>
    <h2 className="dm-h3" style={{ fontSize: '2.2rem', marginBottom: 20 }}>{title}</h2>
    {children}
  </section>
);

export default ProjectSection;
