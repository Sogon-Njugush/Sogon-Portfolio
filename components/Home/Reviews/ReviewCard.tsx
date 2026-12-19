import Image from "next/image";
import React from "react";
import { FaStar } from "react-icons/fa";

type Props = {
  review: {
    name: string;
    review: string;
    rating: number;
    image: string;
    profession: string;
  };
};

const ReviewCard = ({ review }: Props) => {
  const { name, review: clientReview, rating, image, profession } = review;
  return (
    <div className="surface-card p-7 h-full flex flex-col justify-between m-2">
      <div>
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-50 dark:bg-orange-500/10 text-orange-700 dark:text-orange-400 text-xs font-bold mb-5">
          <FaStar className="w-3.5 h-3.5 text-orange-500" />
          <span>{rating} / 5.0</span>
        </div>
        <p className="text-slate-700 dark:text-slate-300 leading-relaxed text-sm sm:text-base">
          &ldquo;{clientReview}&rdquo;
        </p>
      </div>
      <div className="mt-6 pt-5 border-t border-slate-100 dark:border-slate-800 flex items-center gap-3.5">
        <Image
          src={image}
          alt={name}
          width={42}
          height={42}
          className="rounded-full object-cover border border-slate-200 dark:border-slate-700"
        />
        <div>
          <h4 className="text-sm font-bold text-slate-900 dark:text-white">
            {name}
          </h4>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {profession}
          </p>
        </div>
      </div>
    </div>
  );
};

export default ReviewCard;
