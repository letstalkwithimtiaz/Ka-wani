import React from 'react';
import { CheckCircle2 } from 'lucide-react';

export interface ServiceTreeItem {
  title: string;
  description: string;
}

interface ServicesTreeProps {
  items: ServiceTreeItem[];
}

export default function ServicesTree({ items }: ServicesTreeProps) {
  return (
    <div className="relative pl-8 md:pl-0">
      {/* Vertical Trunk Line: Left on mobile, Center on tablet/desktop */}
      <div
        className="absolute left-3 md:left-1/2 top-4 bottom-4 w-px md:-translate-x-1/2 bg-primary-400"
        aria-hidden="true"
      />

      <div className="space-y-8">
        {items.map((offer, idx) => {
          const isLeft = idx % 2 === 0;
          const nodeLabel = String(idx + 1).padStart(2, '0');

          return (
            <div
              key={offer.title}
              className="relative md:grid md:grid-cols-2 md:items-center"
            >
              {/* Mobile Trunk Node */}
              <div
                className="md:hidden absolute -left-8 top-6 w-6 h-6 rounded-full bg-primary-500 border-2 border-background-50 text-text-950 font-mono text-xs font-bold flex items-center justify-center shadow-xs"
                aria-hidden="true"
              >
                {idx + 1}
              </div>

              {/* Desktop Center Trunk Node */}
              <div
                className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-primary-500 border-4 border-background-50 text-text-950 font-mono text-xs font-bold items-center justify-center shadow-sm"
                aria-hidden="true"
              >
                {nodeLabel}
              </div>

              {/* Alternating Branch Card: Left for even indices, Right for odd indices */}
              <div
                className={`relative ${
                  isLeft
                    ? 'md:col-start-1 md:pr-12'
                    : 'md:col-start-2 md:pl-12'
                }`}
              >
                {/* Horizontal Branch Stem from Center Trunk to Card */}
                <span
                  className={`hidden md:block absolute top-1/2 -translate-y-1/2 h-px w-8 bg-primary-400 ${
                    isLeft ? 'right-4' : 'left-4'
                  }`}
                  aria-hidden="true"
                />

                <article className="group bg-primary-50 border border-background-300 hover:border-primary-500 rounded-lg p-6 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 text-left space-y-2">
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="w-5 h-5 text-accent-800 shrink-0 mt-0.5 transition-transform duration-200 group-hover:scale-110"
                      aria-hidden="true"
                    />
                    <h3 className="text-xl font-bold text-text-950 leading-snug">
                      {offer.title}
                    </h3>
                  </div>
                  <p className="text-sm text-text-800 leading-relaxed pl-7">
                    {offer.description}
                  </p>
                </article>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
