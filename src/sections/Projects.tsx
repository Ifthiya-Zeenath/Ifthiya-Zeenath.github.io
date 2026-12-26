import { Container, ProjectCard } from '../components';
import type { Project } from '../types/portfolio';
import styles from './Projects.module.css';

interface ProjectsProps {
  projects: Project[];
}

export function Projects({ projects }: ProjectsProps) {
  return (
    <section
      id="projects"
      className={styles.section}
      aria-labelledby="projects-heading"
    >
      <Container>
        <div className={styles.header}>
          <div className={styles.headingGroup}>
            <p className={styles.eyebrow}>Selected Work</p>
            <h2 id="projects-heading" className={styles.heading}>
              Featured Projects
            </h2>
          </div>

          <p className={styles.intro}>
            A curated selection of software and web projects spanning mobile
            applications, AI-assisted workflows, and content platforms.
          </p>
        </div>

        <div className={styles.grid}>
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </Container>
    </section>
  );
}
