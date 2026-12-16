import React from 'react';

interface SectionDividerProps {
  label?: string;
}

export default function SectionDivider({ label }: SectionDividerProps) {
  return (
    <div
      aria-hidden={label ? undefined : true}
      className="w-full h-8 bg-background-100 border-y border-background-300 flex items-center"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-xs bg-accent-700" aria-hidden="true" />
          <span className="w-8 h-1 rounded-full bg-primary-500" aria-hidden="true" />
        </div>
        {label && (
          <span className="text-xs font-mono font-bold text-text-700 tracking-wider uppercase">
            {label}
          </span>
        )}
        <div className="h-px flex-1 bg-background-300" aria-hidden="true" />
        <div className="flex items-center gap-2">
          <span className="w-8 h-1 rounded-full bg-primary-500" aria-hidden="true" />
          <span className="w-2 h-2 rounded-xs bg-accent-700" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}
