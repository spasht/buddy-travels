import React from 'react';
import { ScrollReveal } from './ScrollReveal';

interface SectionHeadingProps {
  label: string;
  title: React.ReactNode;
  subtitle?: string;
  align?: 'left' | 'center';
  theme?: 'light' | 'dark';
  className?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  label,
  title,
  subtitle,
  align = 'left',
  theme = 'light',
  className = '',
}) => {
  const isCenter = align === 'center';
  const isDark = theme === 'dark';

  return (
    <ScrollReveal
      className={`${isCenter ? 'mx-auto max-w-3xl text-center' : 'max-w-2xl'} ${className}`}
    >
      <div
        className={`mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] ${
          isDark ? 'text-teal-100' : 'text-teal-700'
        }`}
      >
        <span
          className={`h-0.5 w-6 rounded-full ${
            isDark ? 'bg-sunset-400' : 'bg-sunset'
          }`}
          aria-hidden="true"
        />
        <span>{label}</span>
      </div>
      <h2
        className={`font-heading text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-[2.65rem] lg:leading-[1.14] ${
          isDark ? 'text-white' : 'text-navy'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 text-base leading-relaxed sm:text-lg ${
            isDark ? 'text-slate-200/90' : 'text-muted'
          }`}
        >
          {subtitle}
        </p>
      )}
    </ScrollReveal>
  );
};
