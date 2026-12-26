import type { Project } from '../types/portfolio';
import styles from './ProjectVisual.module.css';

interface ProjectVisualProps {
  project: Project;
}

const visualMeta: Record<
  NonNullable<Project['visualKey']>,
  { label: string; footerLeft: string; footerRight: string }
> = {
  ridesync: {
    label: 'Transit Route Schematic',
    footerLeft: 'Architecture placeholder',
    footerRight: 'Screenshot forthcoming',
  },
  'billing-agent': {
    label: 'Billing Workflow Blueprint',
    footerLeft: 'System flow placeholder',
    footerRight: 'Screenshot forthcoming',
  },
  'lions-club': {
    label: 'CMS Layout Wireframe',
    footerLeft: 'Portal placeholder',
    footerRight: 'In progress',
  },
  'zeenath-jewellers': {
    label: 'Brand Showcase Frame',
    footerLeft: 'Visual placeholder',
    footerRight: 'Live website available',
  },
};

export function ProjectVisual({ project }: ProjectVisualProps) {
  if (project.image) {
    return (
      <div className={styles.frame}>
        <img
          src={project.image.src}
          alt={project.image.alt}
          className={styles.image}
          loading="lazy"
        />
      </div>
    );
  }

  const meta = project.visualKey
    ? visualMeta[project.visualKey]
    : {
        label: 'Project Preview',
        footerLeft: 'Placeholder frame',
        footerRight: 'Screenshot forthcoming',
      };

  return (
    <div className={styles.frame} aria-hidden="true">
      <div className={styles.inner}>
        <div className={styles.metaTop}>
          <span>{meta.label}</span>
          <span className={styles.metaDot} />
        </div>

        <div className={styles.canvas}>
          {project.visualKey === 'ridesync' && (
            <svg
              className={styles.routeSvg}
              viewBox="0 0 320 92"
              fill="none"
            >
              <path
                d="M16 70H90L132 24H212L254 52H304"
                stroke="rgba(242, 239, 233, 0.28)"
                strokeWidth="1.5"
              />
              <path
                d="M90 70L156 70L192 24"
                stroke="rgba(92, 184, 178, 0.45)"
                strokeWidth="1.25"
                strokeDasharray="4 4"
              />
              <circle cx="16" cy="70" r="4" fill="#17191c" stroke="#f2efe9" strokeWidth="1.5" />
              <circle cx="90" cy="70" r="3.5" fill="#17191c" stroke="rgba(242,239,233,0.6)" strokeWidth="1.5" />
              <circle cx="132" cy="24" r="5" fill="#5cb8b2" />
              <circle cx="132" cy="24" r="10" stroke="rgba(92, 184, 178, 0.35)" strokeWidth="1" />
              <circle cx="212" cy="24" r="3.5" fill="#17191c" stroke="rgba(242,239,233,0.6)" strokeWidth="1.5" />
              <circle cx="254" cy="52" r="3.5" fill="#17191c" stroke="rgba(242,239,233,0.6)" strokeWidth="1.5" />
              <circle cx="304" cy="52" r="4" fill="#17191c" stroke="#f2efe9" strokeWidth="1.5" />
            </svg>
          )}

          {project.visualKey === 'billing-agent' && (
            <div className={styles.pipeline}>
              <div className={styles.pipelineNode}>
                <span className={styles.pipelineLabel}>01 Bill</span>
                <span className={styles.barLong} />
                <span className={styles.barShort} />
              </div>
              <div className={`${styles.pipelineNode} ${styles.pipelineNodeActive}`}>
                <span className={styles.pipelineLabel}>02 Agent</span>
                <span className={styles.barLong} />
                <span className={styles.barShort} />
              </div>
              <div className={styles.pipelineNode}>
                <span className={styles.pipelineLabel}>03 Pay</span>
                <span className={styles.barLong} />
                <span className={styles.barShort} />
              </div>
            </div>
          )}

          {project.visualKey === 'lions-club' && (
            <div className={styles.wireframe}>
              <div className={styles.wireframeBar}>
                <div className={styles.wireframeDots}>
                  <span className={styles.wireframeDot} />
                  <span className={styles.wireframeDot} />
                  <span className={styles.wireframeDot} />
                </div>
                <span className={styles.wireframeRule} />
              </div>
              <div className={styles.wireframeBody}>
                <div className={styles.wireframeSidebar}>
                  <span className={styles.barLong} />
                  <span className={styles.barShort} />
                  <span className={styles.barLong} />
                  <span className={styles.barShort} />
                </div>
                <div className={styles.wireframeMain}>
                  <div className={styles.wireframeBlock} />
                  <span className={styles.barLong} />
                  <span className={styles.barShort} />
                </div>
              </div>
            </div>
          )}

          {project.visualKey === 'zeenath-jewellers' && (
            <div className={styles.monogramFrame}>
              <span className={styles.monogram}>ZJ</span>
            </div>
          )}

          {!project.visualKey && (
            <div className={styles.genericGrid}>
              <div className={styles.genericCell} />
              <div className={styles.genericCell} />
              <div className={styles.genericCell} />
              <div className={styles.genericCell} />
            </div>
          )}
        </div>

        <div className={styles.metaBottom}>
          <span>{meta.footerLeft}</span>
          <span>{meta.footerRight}</span>
        </div>
      </div>
    </div>
  );
}
