import SectionHeading from "@/components/Helper/SectionHeading";
import { aboutInfo } from "@/Data/data";
import React from "react";
import { FaCode, FaDatabase, FaLayerGroup, FaRocket } from "react-icons/fa";

const stats = [
  { label: "Satisfied Customers", value: aboutInfo.client },
  { label: "Years Experience", value: aboutInfo.experience },
  { label: "Completed Projects", value: aboutInfo.project },
  { label: "Websites Launched", value: aboutInfo.website },
];

const pillars = [
  {
    title: "Frontend Development",
    desc: "Responsive, accessible interfaces built with React, Next.js, TypeScript, and Tailwind CSS.",
    badge: "Verified",
    iconBg: "bg-orange-100 text-orange-600 dark:bg-orange-500/15 dark:text-orange-400",
    Icon: FaCode,
  },
  {
    title: "Backend Development",
    desc: "Secure RESTful APIs and scalable server architectures using Node.js, Express, PHP, and NestJS.",
    badge: "Verified",
    iconBg: "bg-blue-100 text-blue-600 dark:bg-blue-500/15 dark:text-blue-400",
    Icon: FaDatabase,
  },
  {
    title: "Full Stack Delivery",
    desc: "End-to-end engineering from database modeling and authentication to deployment and monitoring.",
    badge: "Verified",
    iconBg: "bg-emerald-100 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400",
    Icon: FaLayerGroup,
  },
  {
    title: "Performance & Quality",
    desc: "Clean, maintainable codebases tuned for fast load times, SEO, and smooth user experiences.",
    badge: "Verified",
    iconBg: "bg-purple-100 text-purple-600 dark:bg-purple-500/15 dark:text-purple-400",
    Icon: FaRocket,
  },
];

const About = () => {
  return (
    <>
      <section className="bg-slate-50 dark:bg-[#0b1221] border-y border-slate-200 dark:border-slate-800 py-12">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          {stats.map((s) => (
            <div key={s.label}>
              <p className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                {s.value}
              </p>
              <p className="mt-1.5 text-xs sm:text-sm font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section
        id="about"
        className="py-24 bg-slate-50 dark:bg-[#0b1221] transition-colors"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <SectionHeading
            eyebrow="About Me"
            subtitle={aboutInfo.description}
          >
            Engineering Reliable Digital Solutions
          </SectionHeading>

          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {pillars.map(({ title, desc, badge, iconBg, Icon }, i) => (
              <div
                key={title}
                data-aos="fade-up"
                data-aos-delay={i * 80}
                className="surface-card p-6 hover:-translate-y-1"
              >
                <div className="flex items-center justify-between mb-5">
                  <span
                    className={`w-11 h-11 rounded-xl flex items-center justify-center ${iconBg}`}
                  >
                    <Icon className="w-5 h-5" />
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-500/20">
                    {badge}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  {title}
                </h3>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
