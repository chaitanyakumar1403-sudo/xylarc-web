import styles from './SectionHeading.module.css';
import { cn } from '@/lib/utils';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  description?: string;
  align?: 'left' | 'center';
  className?: string;
}

export function SectionHeading({ eyebrow, title, subtitle, description, align = 'center', className }: SectionHeadingProps) {
  const text = subtitle || description;
  return (
    <div className={cn(styles.wrapper, styles[align], className)}>
      {eyebrow && <span className={styles.eyebrow}>{eyebrow}</span>}
      <h2 className={styles.title}>{title}</h2>
      {text && <p className={styles.subtitle}>{text}</p>}
    </div>
  );
}
