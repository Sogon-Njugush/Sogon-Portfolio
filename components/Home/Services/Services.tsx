import SectionHeading from "@/components/Helper/SectionHeading";
import { servicesData } from "@/Data/data";
import React from "react";
import ServiceCard from "./ServiceCard";

const Services = () => {
  return (
    <section
      id="services"
      className="py-24 bg-white dark:bg-[#050a14] transition-colors"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHeading
          eyebrow="Services"
          subtitle="Foundational engineering services tailored to help businesses launch, scale, and maintain modern web platforms."
        >
          Foundational Expertise for Your Platform
        </SectionHeading>

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {servicesData.map((service, i) => (
            <div key={service.id} data-aos="fade-up" data-aos-delay={(i % 4) * 80}>
              <ServiceCard service={service} index={i} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
