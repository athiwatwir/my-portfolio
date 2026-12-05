import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from '../i18n/ui';

export type ProjectEntry = CollectionEntry<'projects'>;

export type LocalizedProject = {
  id: string;
  slug: string;
  featured: boolean;
  order: number;
  technologies: string[];
  thumbnail: string;
  gallery: string[];
  liveUrl?: string;
  githubUrl?: string;
  title: string;
  category: string;
  summary: string;
  overview: string;
  features: string[];
  problem?: string;
  solution?: string;
  concept?: string;
  architecture?: string;
  responsibilities?: string[];
};

export async function getProjects(): Promise<ProjectEntry[]> {
  const projects = await getCollection('projects');
  return projects.sort((a, b) => a.data.order - b.data.order);
}

export async function getFeaturedProjects(): Promise<ProjectEntry[]> {
  const projects = await getProjects();
  return projects.filter((project) => project.data.featured);
}

export function localizeProject(
  project: ProjectEntry,
  lang: Lang,
): LocalizedProject {
  const localized = project.data[lang];

  return {
    id: project.id,
    slug: project.data.slug,
    featured: project.data.featured,
    order: project.data.order,
    technologies: project.data.technologies,
    thumbnail: project.data.thumbnail,
    gallery: project.data.gallery,
    liveUrl: project.data.liveUrl,
    githubUrl: project.data.githubUrl,
    title: localized.title,
    category: localized.category,
    summary: localized.summary,
    overview: localized.overview,
    features: localized.features,
    problem: localized.problem,
    solution: localized.solution,
    concept: localized.concept,
    architecture: localized.architecture,
    responsibilities: localized.responsibilities,
  };
}

export async function getLocalizedProjects(lang: Lang): Promise<LocalizedProject[]> {
  const projects = await getProjects();
  return projects.map((project) => localizeProject(project, lang));
}

export async function getProjectBySlug(
  slug: string,
): Promise<ProjectEntry | undefined> {
  const projects = await getProjects();
  return projects.find((project) => project.data.slug === slug);
}

export function getRelatedProjects(
  projects: LocalizedProject[],
  currentSlug: string,
  limit = 3,
): LocalizedProject[] {
  const current = projects.find((project) => project.slug === currentSlug);
  if (!current) return projects.slice(0, limit);

  const sameCategory = projects.filter(
    (project) =>
      project.slug !== currentSlug && project.category === current.category,
  );
  const others = projects.filter(
    (project) =>
      project.slug !== currentSlug && project.category !== current.category,
  );

  return [...sameCategory, ...others].slice(0, limit);
}
