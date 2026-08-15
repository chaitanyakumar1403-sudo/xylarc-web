import { cn } from '@/lib/utils';
import styles from './GlassPanel.module.css';

interface GlassPanelProps {
  children: React.ReactNode;
  id?: string;
  className?: string;
  hover?: boolean;
  as?: 'div' | 'article' | 'section';
  style?: React.CSSProperties;
}

export function GlassPanel({ children, id, className, hover = false, as: Tag = 'div', style }: GlassPanelProps) {
  return (
    <Tag id={id} className={cn(styles.panel, hover && styles.hover, className)} style={style}>
      {children}
    </Tag>
  );
}
