import SectionHeading from "@/components/Helper/SectionHeading";
import React from "react";
import ContactForm from "./ContactForm";
import ContactInfo from "./ContactInfo";

const Contact = () => {
  return (
    <section
      id="contact"
      className="py-24 bg-white dark:bg-[#050a14] transition-colors"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHeading
          eyebrow="Get in Touch"
          subtitle="Ready to build your next web platform? Reach out to discuss timelines, scope, and collaboration."
        >
          Ready to Build Your Next Project?
        </SectionHeading>

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7" data-aos="fade-up">
            <ContactForm />
          </div>
          <div className="lg:col-span-5" data-aos="fade-up" data-aos-delay="120">
            <ContactInfo />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
