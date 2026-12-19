import { projectData } from "@/Data/data";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import {
  FaBuilding,
  FaClock,
  FaExternalLinkAlt,
  FaMapMarkedAlt,
  FaCode,
} from "react-icons/fa";

const projectMeta: Record<
  number,
  {
    title: string;
    tag: string;
    description?: string;
    icon?: React.ComponentType<{ className?: string }>;
    accent?: string;
  }
> = {
  1: { title: "Nexius CMS Design Template", tag: "CMS" },
  2: { title: "HOPn Site", tag: "Web App" },
  3: { title: "Nexius Site", tag: "Enterprise" },
  4: { title: "Zanex", tag: "Corporate" },
  5: { title: "NAIVASHA TTI", tag: "Education" },
  6: {
    title: "SitePluse",
    tag: "Multi-Tenant SaaS",
    description: "Multi-tenant SaaS platform",
    icon: FaBuilding,
    accent: "from-orange-500/20 via-red-500/10 to-slate-900",
  },
  7: {
    title: "ArdhiTrace",
    tag: "GIS App",
    description: "Geospatial mapping and tracking application",
    icon: FaMapMarkedAlt,
    accent: "from-emerald-500/20 via-teal-500/10 to-slate-900",
  },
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
            Production websites, templates, SaaS platforms, and GIS applications
            built across multiple industries.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {projectData.map((project, i) => {
            const meta = projectMeta[project.id] || {
              title: `Project ${project.id}`,
              tag: "Web App",
            };
            const isUpcoming = !project.url;
            const FallbackIcon = meta.icon || FaCode;

            const cardContent = (
              <>
                <div className="relative aspect-[16/9] overflow-hidden bg-slate-800">
                  {project.image ? (
                    <Image
                      src={project.image}
                      alt={meta.title}
                      fill
                      className={`object-cover transition-transform duration-500 ${
                        isUpcoming
                          ? "opacity-75 group-hover:opacity-90"
                          : "group-hover:scale-105"
                      }`}
                    />
                  ) : (
                    <div
                      className={`w-full h-full flex flex-col items-center justify-center bg-gradient-to-br ${
                        meta.accent || "from-slate-700/40 to-slate-900"
                      }`}
                    >
                      <div className="w-16 h-16 rounded-2xl bg-white/10 border border-white/15 backdrop-blur-sm flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300">
                        <FallbackIcon className="w-8 h-8 text-orange-400" />
                      </div>
                      <span className="text-xs font-semibold uppercase tracking-widest text-slate-300">
                        {meta.tag}
                      </span>
                    </div>
                  )}

                  {isUpcoming && (
                    <span className="absolute top-3 right-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold uppercase tracking-wider bg-slate-950/80 text-orange-400 border border-orange-500/40 backdrop-blur-sm">
                      <FaClock className="w-3 h-3" />
                      Upcoming
                    </span>
                  )}
                </div>

                <div className="p-6 flex items-center justify-between gap-4">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-orange-400">
                      {meta.tag}
                    </span>
                    <h3 className="mt-1 text-lg font-bold text-white group-hover:text-orange-400 transition-colors">
                      {meta.title}
                    </h3>
                    {meta.description && (
                      <p className="mt-1 text-xs text-slate-400">
                        {meta.description}
                      </p>
                    )}
                  </div>

                  {isUpcoming ? (
                    <span className="px-3 py-1 rounded-full text-[11px] font-semibold bg-white/10 text-slate-300 border border-white/10 shrink-0">
                      Soon
                    </span>
                  ) : (
                    <span className="w-9 h-9 rounded-full bg-white/10 group-hover:bg-orange-600 flex items-center justify-center transition-colors shrink-0">
                      <FaExternalLinkAlt className="w-3.5 h-3.5 text-white" />
                    </span>
                  )}
                </div>
              </>
            );

            const cardClasses =
              "group rounded-2xl overflow-hidden bg-slate-800/60 dark:bg-[#0b1221] border border-slate-700/80 dark:border-slate-800 backdrop-blur-md hover:border-orange-500/70 transition-all duration-300 flex flex-col";

            return isUpcoming ? (
              <div
                key={project.id}
                data-aos="fade-up"
                data-aos-delay={(i % 3) * 100}
                className={cardClasses}
              >
                {cardContent}
              </div>
            ) : (
              <Link
                key={project.id}
                href={project.url}
                target="_blank"
                data-aos="fade-up"
                data-aos-delay={(i % 3) * 100}
                className={cardClasses}
              >
                {cardContent}
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Project;
