import SectionHeading from "@/components/Helper/SectionHeading";
import { skillsData } from "@/Data/data";
import React from "react";
import SkillCard from "./SkillCard";

const Skills = () => {
  const marqueeItems = [...skillsData, ...skillsData];
  return (
    <section
      id="skills"
      className="py-24 bg-white dark:bg-[#050a14] overflow-hidden transition-colors"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHeading
          eyebrow="Tech Stack"
          subtitle="Modern frameworks, databases, and tooling used to build fast, reliable full-stack applications."
        >
          Skills & Technologies
        </SectionHeading>

        <div className="mt-14 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5">
          {skillsData.map((skill, i) => (
            <div key={skill.id} data-aos="fade-up" data-aos-delay={(i % 5) * 60}>
              <SkillCard skill={skill} />
            </div>
          ))}
        </div>
      </div>

      <div className="mt-20 pt-10 border-t border-slate-200 dark:border-slate-800">
        <p className="text-center text-xs font-semibold uppercase tracking-widest text-slate-500 dark:text-slate-400 mb-6">
          Core Stack Marquee
        </p>
        <div className="overflow-hidden">
          <div className="animate-marquee gap-10 px-4">
            {marqueeItems.map((s, idx) => (
              <span
                key={`${s.id}-${idx}`}
                className="text-base sm:text-lg font-bold text-slate-400 dark:text-slate-600 hover:text-orange-600 dark:hover:text-orange-400 transition-colors whitespace-nowrap"
              >
                {s.title}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
