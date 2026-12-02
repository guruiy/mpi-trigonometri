import React, { useState } from 'react';
import { SCHOOL_IDENTITY } from '../data/curriculum';

interface SchoolLogoProps {
  className?: string;
}

export const SchoolLogo: React.FC<SchoolLogoProps> = ({ className = 'w-12 h-12' }) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`${className} flex items-center justify-center rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 text-sky-700 dark:text-sky-400 shrink-0`}
        title={SCHOOL_IDENTITY.school}
      >
        <svg viewBox="0 0 40 40" className="w-7 h-7" aria-hidden="true">
          <path
            d="M20 4 L34 10 V20 C34 28.5 28 34.5 20 37 C12 34.5 6 28.5 6 20 V10 Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
          />
          <path d="M12 27 L28 27 L28 13 Z" fill="currentColor" fillOpacity="0.2" stroke="currentColor" strokeWidth="2" />
        </svg>
      </div>
    );
  }

  return (
    <img
      src={SCHOOL_IDENTITY.logoUrl}
      alt={`Logo ${SCHOOL_IDENTITY.school}`}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`${className} object-contain rounded-lg shrink-0 bg-white p-1 border border-slate-200 dark:border-slate-700`}
    />
  );
};
