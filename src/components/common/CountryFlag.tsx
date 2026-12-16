import React from 'react';
import type { FlagCode } from '../../types';

interface CountryFlagProps {
  code: FlagCode;
  label?: string;
  className?: string;
}

/**
 * Crisp inline SVG flags for all 15 destination countries & territories.
 * Ensures consistent rendering across Windows, macOS, Android and iOS without emoji fallback issues.
 */
export const CountryFlag: React.FC<CountryFlagProps> = ({
  code,
  label,
  className = 'w-7 h-5',
}) => {
  const renderFlagGraphic = () => {
    switch (code) {
      case 'AE':
        return (
          <>
            <rect width="24" height="6" y="0" fill="#00732F" />
            <rect width="24" height="6" y="6" fill="#FFFFFF" />
            <rect width="24" height="6" y="12" fill="#000000" />
            <rect width="6.5" height="18" x="0" y="0" fill="#FF0000" />
          </>
        );
      case 'VN':
        return (
          <>
            <rect width="24" height="18" fill="#DA251D" />
            <polygon
              points="12,3.5 13.4,7.7 17.8,7.7 14.2,10.3 15.6,14.5 12,11.9 8.4,14.5 9.8,10.3 6.2,7.7 10.6,7.7"
              fill="#FFCD00"
            />
          </>
        );
      case 'TH':
        return (
          <>
            <rect width="24" height="3" y="0" fill="#A51931" />
            <rect width="24" height="3" y="3" fill="#FFFFFF" />
            <rect width="24" height="6" y="6" fill="#2D2A4A" />
            <rect width="24" height="3" y="12" fill="#FFFFFF" />
            <rect width="24" height="3" y="15" fill="#A51931" />
          </>
        );
      case 'MY':
        return (
          <>
            <rect width="24" height="18" fill="#FFFFFF" />
            {[0, 2.57, 5.14, 7.71, 10.28, 12.85, 15.42].map((y, idx) => (
              <rect key={idx} width="24" height="1.29" y={y} fill="#CC0001" />
            ))}
            <rect width="12" height="10.2" fill="#010066" />
            <circle cx="5.2" cy="5.1" r="2.8" fill="#FFCC00" />
            <circle cx="6.2" cy="5.1" r="2.3" fill="#010066" />
            <circle cx="8.6" cy="5.1" r="1.4" fill="#FFCC00" />
          </>
        );
      case 'SG':
        return (
          <>
            <rect width="24" height="9" y="0" fill="#EF3340" />
            <rect width="24" height="9" y="9" fill="#FFFFFF" />
            <circle cx="5.5" cy="4.5" r="2.6" fill="#FFFFFF" />
            <circle cx="6.5" cy="4.5" r="2.2" fill="#EF3340" />
            <circle cx="7.4" cy="3.2" r="0.45" fill="#FFFFFF" />
            <circle cx="8.7" cy="4.2" r="0.45" fill="#FFFFFF" />
            <circle cx="8.3" cy="5.7" r="0.45" fill="#FFFFFF" />
            <circle cx="6.7" cy="5.7" r="0.45" fill="#FFFFFF" />
            <circle cx="6.3" cy="4.2" r="0.45" fill="#FFFFFF" />
          </>
        );
      case 'KH':
        return (
          <>
            <rect width="24" height="4.5" y="0" fill="#032EA1" />
            <rect width="24" height="9" y="4.5" fill="#E00025" />
            <rect width="24" height="4.5" y="13.5" fill="#032EA1" />
            <path
              d="M7.5 12.5H16.5V11H15.2V9H14V7.5L13 6.2L12 7.5V6L11 7.5V9H9.8V11H7.5V12.5Z"
              fill="#FFFFFF"
            />
          </>
        );
      case 'OM':
        return (
          <>
            <rect width="24" height="6" y="0" fill="#FFFFFF" />
            <rect width="24" height="6" y="6" fill="#DB161B" />
            <rect width="24" height="6" y="12" fill="#008000" />
            <rect width="7" height="18" x="0" y="0" fill="#DB161B" />
            <path d="M2.2 3.2L4.8 5.8M4.8 3.2L2.2 5.8" stroke="#FFFFFF" strokeWidth="0.9" />
          </>
        );
      case 'GE':
        return (
          <>
            <rect width="24" height="18" fill="#FFFFFF" />
            <rect x="10" width="4" height="18" fill="#FF0000" />
            <rect y="7" width="24" height="4" fill="#FF0000" />
            <path
              d="M4.5 2.5V4.5M3.5 3.5H5.5M19.5 2.5V4.5M18.5 3.5H20.5M4.5 13.5V15.5M3.5 14.5H5.5M19.5 13.5V15.5M18.5 14.5H20.5"
              stroke="#FF0000"
              strokeWidth="1.2"
            />
          </>
        );
      case 'AM':
        return (
          <>
            <rect width="24" height="6" y="0" fill="#D90012" />
            <rect width="24" height="6" y="6" fill="#0033A0" />
            <rect width="24" height="6" y="12" fill="#F2A800" />
          </>
        );
      case 'ZM':
        return (
          <>
            <rect width="24" height="18" fill="#198A00" />
            <rect x="15" y="7" width="3" height="11" fill="#DE2010" />
            <rect x="18" y="7" width="3" height="11" fill="#000000" />
            <rect x="21" y="7" width="3" height="11" fill="#EF7D00" />
            <path d="M16 4.2C18 3 21 3 22.5 4.2L19.5 5.4Z" fill="#EF7D00" />
          </>
        );
      case 'KZ':
        return (
          <>
            <rect width="24" height="18" fill="#00AFCA" />
            <circle cx="12" cy="8" r="2.7" fill="#FEC50C" />
            <path d="M8.5 12.2C10.5 13.5 13.5 13.5 15.5 12.2" stroke="#FEC50C" strokeWidth="1.2" fill="none" />
            <rect x="1.5" y="2" width="1.2" height="14" fill="#FEC50C" />
          </>
        );
      case 'CN':
        return (
          <>
            <rect width="24" height="18" fill="#DE2910" />
            <polygon
              points="5.5,2.5 6.2,4.7 8.5,4.7 6.6,6 7.3,8.2 5.5,6.9 3.7,8.2 4.4,6 2.5,4.7 4.8,4.7"
              fill="#FFDE00"
            />
            <circle cx="10.2" cy="2.6" r="0.6" fill="#FFDE00" />
            <circle cx="11.4" cy="4.3" r="0.6" fill="#FFDE00" />
            <circle cx="11.3" cy="6.4" r="0.6" fill="#FFDE00" />
            <circle cx="10" cy="8" r="0.6" fill="#FFDE00" />
          </>
        );
      case 'HK':
        return (
          <>
            <rect width="24" height="18" fill="#DE2910" />
            <circle cx="12" cy="7" r="1.8" fill="#FFFFFF" />
            <circle cx="14.1" cy="8.7" r="1.8" fill="#FFFFFF" />
            <circle cx="13.2" cy="11.2" r="1.8" fill="#FFFFFF" />
            <circle cx="10.8" cy="11.2" r="1.8" fill="#FFFFFF" />
            <circle cx="9.9" cy="8.7" r="1.8" fill="#FFFFFF" />
            <circle cx="12" cy="9.2" r="1.2" fill="#DE2910" />
          </>
        );
      case 'MO':
        return (
          <>
            <rect width="24" height="18" fill="#00785E" />
            <path d="M12 6C10.5 8 10.5 11 12 12.5C13.5 11 13.5 8 12 6Z" fill="#FFFFFF" />
            <path d="M9 9.5C9.5 11 10.8 12 12 12.5C11 10.8 10 9.8 9 9.5Z" fill="#FFFFFF" />
            <path d="M15 9.5C14.5 11 13.2 12 12 12.5C13 10.8 14 9.8 15 9.5Z" fill="#FFFFFF" />
            <rect x="8.5" y="13.3" width="7" height="0.9" fill="#FFFFFF" />
            <circle cx="12" cy="3.8" r="0.9" fill="#FFDE00" />
          </>
        );
      case 'MV':
        return (
          <>
            <rect width="24" height="18" fill="#D21034" />
            <rect x="4" y="3.5" width="16" height="11" fill="#007E3A" />
            <circle cx="12.6" cy="9" r="3" fill="#FFFFFF" />
            <circle cx="13.7" cy="9" r="2.7" fill="#007E3A" />
          </>
        );
      case 'AZ':
        return (
          <>
            <rect width="24" height="6" y="0" fill="#00B5E2" />
            <rect width="24" height="6" y="6" fill="#EF3340" />
            <rect width="24" height="6" y="12" fill="#509E2F" />
            <circle cx="11.6" cy="9" r="2.1" fill="#FFFFFF" />
            <circle cx="12.2" cy="9" r="1.7" fill="#EF3340" />
            <circle cx="13.8" cy="9" r="0.85" fill="#FFFFFF" />
          </>
        );
      case 'UZ':
        return (
          <>
            <rect width="24" height="5.6" y="0" fill="#0099B5" />
            <rect width="24" height="0.6" y="5.6" fill="#CE1126" />
            <rect width="24" height="5.6" y="6.2" fill="#FFFFFF" />
            <rect width="24" height="0.6" y="11.8" fill="#CE1126" />
            <rect width="24" height="5.6" y="12.4" fill="#1EB53A" />
            <circle cx="4.2" cy="2.8" r="1.6" fill="#FFFFFF" />
            <circle cx="4.8" cy="2.8" r="1.35" fill="#0099B5" />
            <circle cx="7.4" cy="2.1" r="0.35" fill="#FFFFFF" />
            <circle cx="8.8" cy="2.1" r="0.35" fill="#FFFFFF" />
            <circle cx="7.4" cy="3.5" r="0.35" fill="#FFFFFF" />
            <circle cx="8.8" cy="3.5" r="0.35" fill="#FFFFFF" />
            <circle cx="10.2" cy="3.5" r="0.35" fill="#FFFFFF" />
          </>
        );
      case 'MU':
        return (
          <>
            <rect width="24" height="4.5" y="0" fill="#EA2839" />
            <rect width="24" height="4.5" y="4.5" fill="#1A206D" />
            <rect width="24" height="4.5" y="9" fill="#FFD500" />
            <rect width="24" height="4.5" y="13.5" fill="#00A551" />
          </>
        );
      case 'IN':
        return (
          <>
            <rect width="24" height="6" y="0" fill="#FF9933" />
            <rect width="24" height="6" y="6" fill="#FFFFFF" />
            <rect width="24" height="6" y="12" fill="#138808" />
            <circle cx="12" cy="9" r="2.1" fill="none" stroke="#000080" strokeWidth="0.6" />
            <circle cx="12" cy="9" r="0.45" fill="#000080" />
          </>
        );
      case 'ID':
        return (
          <>
            <rect width="24" height="9" y="0" fill="#CE1126" />
            <rect width="24" height="9" y="9" fill="#FFFFFF" />
          </>
        );
    }
  };

  return (
    <svg
      viewBox="0 0 24 18"
      className={`shrink-0 rounded-[3px] shadow-sm ring-1 ring-black/10 ${className}`}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      {renderFlagGraphic()}
    </svg>
  );
};
