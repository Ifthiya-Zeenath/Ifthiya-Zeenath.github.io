import styles from './Tag.module.css';

interface TagProps {
  label: string;
}

export function Tag({ label }: TagProps) {
  return <li className={styles.tag}>{label}</li>;
}
