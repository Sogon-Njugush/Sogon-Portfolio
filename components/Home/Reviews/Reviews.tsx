import SectionHeading from "@/components/Helper/SectionHeading";
import { clientReviews } from "@/Data/data";
import React from "react";
import ReviewCard from "./ReviewCard";

const Reviews = () => {
  return (
    <section
      id="reviews"
      className="py-24 bg-slate-50 dark:bg-[#0b1221] border-t border-slate-200 dark:border-slate-800 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHeading
          eyebrow="Client Recognition"
          subtitle="What clients and collaborators say about working together."
        >
          Trusted by Teams & Leaders
        </SectionHeading>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6">
          {clientReviews.map((review, i) => (
            <div key={review.name} data-aos="fade-up" data-aos-delay={i * 100}>
              <ReviewCard review={review} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reviews;
