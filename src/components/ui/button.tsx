import Link from 'next/link';
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'light';

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-estate-gold text-estate-ink shadow-glow hover:-translate-y-0.5 hover:bg-[#e3c47b]',
  secondary:
    'border border-estate-gold/50 bg-estate-ink text-estate-ivory hover:-translate-y-0.5 hover:border-estate-gold',
  ghost:
    'border border-estate-ink/10 bg-white/70 text-estate-ink backdrop-blur hover:-translate-y-0.5 hover:border-estate-bronze/40',
  light:
    'border border-white/20 bg-white/[0.12] text-white backdrop-blur hover:-translate-y-0.5 hover:bg-white/[0.18]',
};

const baseClasses =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-button px-5 py-2.5 text-sm font-semibold transition duration-300 focus:outline-none focus:ring-2 focus:ring-estate-gold focus:ring-offset-2 disabled:pointer-events-none disabled:opacity-55';

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  variant?: ButtonVariant;
};

type ButtonLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  children: ReactNode;
  href: string;
  variant?: ButtonVariant;
};

export function Button({ children, className = '', variant = 'primary', ...props }: ButtonProps) {
  return (
    <button className={`${baseClasses} ${variantClasses[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
}

export function ButtonLink({
  children,
  className = '',
  href,
  variant = 'primary',
  ...props
}: ButtonLinkProps) {
  return (
    <Link href={href} className={`${baseClasses} ${variantClasses[variant]} ${className}`} {...props}>
      {children}
    </Link>
  );
}
