import React from 'react';
import { BUSINESS_CONFIG } from '../../config/business';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
  className?: string;
  heightClass?: string;
}

/**
 * Centralized brand logo wrapper.
 * Swap `BUSINESS_CONFIG.logo.lightSrc` / `darkSrc` in src/config/business.ts to replace globally.
 */
export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'light',
  className = '',
  heightClass = 'h-9 sm:h-10',
}) => {
  const src =
    variant === 'dark'
      ? BUSINESS_CONFIG.logo.darkSrc
      : BUSINESS_CONFIG.logo.lightSrc;

  return (
    <span className={`inline-flex items-center select-none ${className}`}>
      <img
        src={src}
        alt={BUSINESS_CONFIG.logo.alt}
        className={`${heightClass} w-auto object-contain transition-opacity duration-300`}
        width={220}
        height={47}
      />
    </span>
  );
};
