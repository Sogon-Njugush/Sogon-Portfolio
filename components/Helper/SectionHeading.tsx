import React, { ReactNode } from "react";

type Props = {
  eyebrow?: string;
  subtitle?: string;
  children: ReactNode;
};

const SectionHeading = ({ eyebrow, subtitle, children }: Props) => {
  return (
    <div className="text-center max-w-2xl mx-auto px-4">
      {eyebrow && (
        <span className="inline-flex items-center px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-widest bg-orange-100 text-orange-700 dark:bg-orange-500/10 dark:text-orange-400 border border-orange-200 dark:border-orange-500/20 mb-4">
          {eyebrow}
        </span>
      )}
      <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
        {children}
      </h2>
      {subtitle && (
        <p className="mt-3 text-base text-slate-600 dark:text-slate-400 leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default SectionHeading;
