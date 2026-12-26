import type { Project } from '../types/portfolio';
import { ArrowUpRightIcon } from './Icons';
import { ProjectVisual } from './ProjectVisual';
import { Tag } from './Tag';
import styles from './ProjectCard.module.css';

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const projectLabel = project.number
    ? `Project ${project.number}`
    : project.year ?? 'Project';

  return (
    <article className={styles.card}>
      <div className={styles.header}>
        <span className={styles.number}>{projectLabel}</span>
        {project.status ? (
          <span className={styles.status}>
            <span className={styles.statusDot} aria-hidden="true" />
            {project.status}
          </span>
        ) : project.year ? (
          <span className={styles.number}>{project.year}</span>
        ) : null}
      </div>

      <div className={styles.visual}>
        <ProjectVisual project={project} />
      </div>

      <div className={styles.body}>
        <h3 className={styles.title}>{project.title}</h3>
        <p className={styles.description}>{project.summary}</p>

        <ul className={styles.tags} aria-label={`${project.title} technologies`}>
          {project.technologies.map((tech) => (
            <Tag key={tech} label={tech} />
          ))}
        </ul>

        <div className={styles.footer}>
          {project.links.length > 0 ? (
            <div className={styles.linkList}>
              {project.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className={styles.link}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>{link.label}</span>
                  <ArrowUpRightIcon className={styles.linkIcon} />
                </a>
              ))}
            </div>
          ) : (
            <span className={styles.footerNote}>
              {project.status === 'In Progress'
                ? 'Active development'
                : 'Preview & details forthcoming'}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
