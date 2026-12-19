import type { ComponentType } from 'react';
import cyberCover from '../assets/covers/cyber-defense-xr.webp';
import biosphereCover from '../assets/covers/biosphere-digital-twin.webp';
import lundgrenCover from '../assets/covers/lundgren-retail-xr.webp';
import { PHIAgentSchematic, ZeroTrustSchematic, AvantSchematic } from '../components/project/Schematics';

export type Project = {
  slug: string;
  name: string;
  /** Card and page title: the result, not the project name */
  result: string;
  category: string;
  isNew?: boolean;
  /** Real capture (image URL) or a schematic component, always shown at 16:9 */
  cover: string | ComponentType;
  coverAlt: string;
  featured?: boolean;
};

// Ordered for the target industries: healthtech and federal first.
export const projects: Project[] = [
  {
    slug: 'phi-ingestion-agent',
    name: 'PHI Ingestion Agent',
    result: 'Kept patient data safe from prompt injection',
    category: 'AI Security',
    isNew: true,
    cover: PHIAgentSchematic,
    coverAlt: 'Pipeline diagram of the PHI Ingestion Agent',
    featured: true,
  },
  {
    slug: 'zero-trust-infrastructure',
    name: 'Zero-Trust Infrastructure',
    result: 'Put patient records out of the internet’s reach',
    category: 'Infrastructure',
    isNew: true,
    cover: ZeroTrustSchematic,
    coverAlt: 'Network diagram of the zero-trust infrastructure',
    featured: true,
  },
  {
    slug: 'cyber-defense-xr',
    name: 'Cyber Defense XR Training',
    result: 'Turned cyber defense into hands-on VR practice',
    category: 'Training Module',
    cover: cyberCover,
    coverAlt: 'The virtual Security Operations Center where trainees practice incident response',
    featured: true,
  },
  {
    slug: 'biosphere-digital-twin',
    name: 'Biosphere 2 Digital Twin',
    result: 'Brought Biosphere 2 into real time to train a humanoid robot',
    category: 'Digital Twin',
    cover: biosphereCover,
    coverAlt: 'A humanoid robot walking a path inside the Biosphere 2 rainforest twin',
  },
  {
    slug: 'lundgren-retail-xr',
    name: 'Lundgren Retail XR Lab',
    result: 'Gave retail researchers a store they can rearrange at will',
    category: 'XR',
    cover: lundgrenCover,
    coverAlt: 'Product displays inside the Lundgren Retail XR Lab',
  },
  {
    slug: 'avant-secure-dashboard',
    name: 'Avant Secure Dashboard',
    result: 'Shipped a HIPAA-ready dashboard on an in-house certificate authority',
    category: 'Platform',
    isNew: true,
    cover: AvantSchematic,
    coverAlt: 'Architecture diagram of the Avant Secure Dashboard',
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
