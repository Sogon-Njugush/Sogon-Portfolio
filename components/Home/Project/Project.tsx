import { projectData } from "@/Data/data";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { FaExternalLinkAlt } from "react-icons/fa";

const projectMeta: Record<number, { title: string; tag: string }> = {
  1: { title: "Nexius CMS Design Template", tag: "CMS" },
  2: { title: "HO PN Site", tag: "Web App" },
  3: { title: "Nexius Site", tag: "Enterprise" },
  4: { title: "Zanex", tag: "Corporate" },
  5: { title: "NAIVASHA TTI", tag: "Education" },
};

const Project = () => {
  return (
    <section
      id="projects"
      className="py-24 bg-slate-900 dark:bg-[#02040a] text-white relative overflow-hidden"
    >
      <div className="pointer-events-none absolute top-0 right-0 w-[520px] h-[520px] rounded-full bg-orange-600/15 blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-flex items-center px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-widest bg-orange-500/15 text-orange-400 border border-orange-500/25 mb-4">
            Selected Work
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Featured Projects
          </h2>
          <p className="mt-3 text-base text-slate-400 leading-relaxed">
            Production websites, templates, and web applications built across CMS, enterprise, corporate, and education sectors.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {projectData.map((project, i) => {
            const meta = projectMeta[project.id] || {
              title: `Project ${project.id}`,
              tag: "Web App",
            };
            return (
              <Link
                key={project.id}
                href={project.url}
                target="_blank"
                data-aos="fade-up"
                data-aos-delay={(i % 3) * 100}
                className="group rounded-2xl overflow-hidden bg-slate-800/60 dark:bg-[#0b1221] border border-slate-700/80 dark:border-slate-800 backdrop-blur-md hover:border-orange-500/70 transition-all duration-300 flex flex-col"
              >
                <div className="relative aspect-[16/9] overflow-hidden bg-slate-800">
                  <Image
                    src={project.image}
                    alt={meta.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6 flex items-center justify-between gap-4">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-orange-400">
                      {meta.tag}
                    </span>
                    <h3 className="mt-1 text-lg font-bold text-white group-hover:text-orange-400 transition-colors">
                      {meta.title}
                    </h3>
                  </div>
                  <span className="w-9 h-9 rounded-full bg-white/10 group-hover:bg-orange-600 flex items-center justify-center transition-colors shrink-0">
                    <FaExternalLinkAlt className="w-3.5 h-3.5 text-white" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Project;
