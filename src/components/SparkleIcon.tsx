import React from 'react';

interface SparkleIconProps {
  className?: string;
}

export const SparkleIcon: React.FC<SparkleIconProps> = ({ className = 'w-4 h-4' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M12 1.5C12.55 7.4 16.6 11.45 22.5 12C16.6 12.55 12.55 16.6 12 22.5C11.45 16.6 7.4 12.55 1.5 12C7.4 11.45 11.45 7.4 12 1.5Z" />
  </svg>
);
