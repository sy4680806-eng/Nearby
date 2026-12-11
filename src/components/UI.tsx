import React, { useState } from 'react';

export const Icon: React.FC<{
  name: string;
  filled?: boolean;
  className?: string;
}> = ({ name, filled = false, className = 'text-[20px]' }) => (
  <span
    className={`material-symbols-outlined ${className}`}
    style={filled ? { fontVariationSettings: "'FILL' 1" } : undefined}
    aria-hidden="true"
  >
    {name}
  </span>
);

export const SafeImage: React.FC<{
  src: string;
  alt: string;
  className?: string;
  fallbackIcon?: string;
}> = ({ src, alt, className = '', fallbackIcon = 'storefront' }) => {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`nearby-gradient flex items-center justify-center text-white ${className}`}
      >
        <Icon name={fallbackIcon} className="text-[22px] opacity-90" />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};

export const ToggleSwitch: React.FC<{
  checked: boolean;
  onChange: () => void;
  ariaLabel: string;
}> = ({ checked, onChange, ariaLabel }) => (
  <button
    type="button"
    role="switch"
    aria-checked={checked}
    aria-label={ariaLabel}
    onClick={onChange}
    className={`w-12 h-7 rounded-full p-1 flex items-center transition-colors duration-150 shrink-0 ${
      checked
        ? 'bg-light-primary-container dark:bg-dark-primary-container justify-end'
        : 'bg-light-surface-container dark:bg-dark-surface-container justify-start'
    }`}
  >
    <span className="w-5 h-5 rounded-full bg-white shadow-sm block" />
  </button>
);
