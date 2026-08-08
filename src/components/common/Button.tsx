import type { ButtonHTMLAttributes } from 'react';
import styles from './Button.module.css';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger';
}

export function Button({ variant = 'primary', className, ...rest }: ButtonProps) {
  const variantClass = { primary: styles.primary, secondary: styles.secondary, danger: styles.danger }[variant];
  const classes = [styles.button, variantClass, className].filter(Boolean).join(' ');
  return <button className={classes} {...rest} />;
}
