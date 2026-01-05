
import React from 'react';

interface SectionProps {
  title: string;
  children: React.ReactNode;
  id?: string;
  className?: string;
}

export const Section: React.FC<SectionProps> = ({ title, children, id, className = "" }) => {
  return (
    <section id={id} className={`py-16 md:py-24 border-b border-black last:border-0 ${className}`}>
      <div className="flex flex-col md:flex-row gap-8 md:gap-16">
        <div className="md:w-1/4">
          <h2 className="text-xs font-bold uppercase tracking-widest sticky top-32 mb-4 md:mb-0">
            {title}
          </h2>
        </div>
        <div className="md:w-3/4">
          {children}
        </div>
      </div>
    </section>
  );
};
