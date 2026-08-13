'use client';

import Link from 'next/link';
import { cn } from '@/lib/utils';
import styles from './Button.module.css';

interface ButtonProps {
  children: React.ReactNode;
  href?: string;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  onClick?: () => void;
  type?: 'button' | 'submit';
  disabled?: boolean;
  'aria-label'?: string;
  style?: React.CSSProperties;
}

export function Button({
  children,
  href,
  variant = 'primary',
  size = 'md',
  className,
  onClick,
  type = 'button',
  disabled,
  ...rest
}: ButtonProps) {
  const cls = cn(styles.button, styles[variant], styles[size], className);

  if (href) {
    return (
      <Link href={href} className={cls} {...rest}>
        <span className={styles.content}>{children}</span>
        <span className={styles.glow} aria-hidden="true" />
      </Link>
    );
  }

  return (
    <button className={cls} onClick={onClick} type={type} disabled={disabled} {...rest}>
      <span className={styles.content}>{children}</span>
      <span className={styles.glow} aria-hidden="true" />
    </button>
  );
}

export function PrimaryButton(props: ButtonProps) {
  return <Button variant="primary" {...props} />;
}

export function SecondaryButton(props: ButtonProps) {
  return <Button variant="secondary" {...props} />;
}

