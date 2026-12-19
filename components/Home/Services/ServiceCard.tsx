"use client";
import Image from "next/image";
import React from "react";

type Props = {
  service: {
    id: number;
    title: string;
    description: string;
    icon: string;
  };
  index?: number;
};

const iconThemes = [
  "bg-orange-100 dark:bg-orange-500/15 border-orange-200 dark:border-orange-500/25",
  "bg-blue-100 dark:bg-blue-500/15 border-blue-200 dark:border-blue-500/25",
  "bg-emerald-100 dark:bg-emerald-500/15 border-emerald-200 dark:border-emerald-500/25",
  "bg-purple-100 dark:bg-purple-500/15 border-purple-200 dark:border-purple-500/25",
];

const ServiceCard = ({ service, index = 0 }: Props) => {
  const theme = iconThemes[index % iconThemes.length];
  return (
    <div className="surface-card p-6 h-full flex flex-col hover:border-orange-400 dark:hover:border-orange-500/60 hover:-translate-y-1">
      <div
        className={`w-12 h-12 rounded-xl border flex items-center justify-center mb-5 ${theme}`}
      >
        <Image
          src={service.icon}
          alt={service.title}
          width={28}
          height={28}
          className="object-contain"
        />
      </div>
      <h3 className="text-lg font-bold text-slate-900 dark:text-white">
        {service.title.trim()}
      </h3>
      <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed flex-1">
        {service.description}
      </p>
      <span className="mt-5 inline-flex items-center text-sm font-semibold text-orange-600 dark:text-orange-400">
        Learn more &rarr;
      </span>
    </div>
  );
};

export default ServiceCard;
