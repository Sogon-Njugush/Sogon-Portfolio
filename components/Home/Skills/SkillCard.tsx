import Image from "next/image";
import React from "react";

type Props = {
  skill: {
    id: number;
    title: string;
    image: string;
    percent: string;
  };
};

const SkillCard = ({ skill }: Props) => {
  const { title, image, percent } = skill;
  return (
    <div className="surface-card p-5 hover:border-orange-400 dark:hover:border-orange-500/60 hover:-translate-y-1 flex flex-col items-center text-center">
      <div className="w-14 h-14 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 flex items-center justify-center p-2.5">
        <Image
          src={image}
          height={40}
          width={40}
          alt={title}
          className="object-contain"
        />
      </div>
      <h3 className="text-sm font-bold mt-4 text-slate-900 dark:text-white">
        {title}
      </h3>
      <div className="w-full mt-3 h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
        <div
          className="h-full rounded-full bg-gradient-to-r from-orange-500 to-red-600"
          style={{ width: percent }}
        />
      </div>
      <span className="mt-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
        {percent}
      </span>
    </div>
  );
};

export default SkillCard;
