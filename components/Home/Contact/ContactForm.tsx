"use client";
import React, { useState } from "react";

const ContactForm = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    e.currentTarget.reset();
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="surface-card p-6 sm:p-10">
      <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
        Let&apos;s work <span className="text-gradient">together</span>
      </h3>
      <p className="mt-2.5 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
        Whether you have a project idea, need a reliable developer to join your
        team, or just want to say hello, send a message and I&apos;ll get back
        to you soon.
      </p>

      {submitted && (
        <div className="mt-5 rounded-xl bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/20 px-4 py-3 text-sm font-medium text-emerald-700 dark:text-emerald-400">
          Thanks for reaching out! Your message has been received.
        </div>
      )}

      <form onSubmit={handleSubmit} className="mt-7 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <input
            required
            type="text"
            placeholder="First Name"
            className="w-full rounded-xl bg-slate-50 dark:bg-[#050a14] text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 px-4 py-3 border border-slate-200 dark:border-slate-800 focus:border-orange-500 outline-none transition-colors text-sm"
          />
          <input
            required
            type="text"
            placeholder="Last Name"
            className="w-full rounded-xl bg-slate-50 dark:bg-[#050a14] text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 px-4 py-3 border border-slate-200 dark:border-slate-800 focus:border-orange-500 outline-none transition-colors text-sm"
          />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <input
            required
            type="email"
            placeholder="Email address"
            className="w-full rounded-xl bg-slate-50 dark:bg-[#050a14] text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 px-4 py-3 border border-slate-200 dark:border-slate-800 focus:border-orange-500 outline-none transition-colors text-sm"
          />
          <input
            type="text"
            placeholder="Phone Number"
            className="w-full rounded-xl bg-slate-50 dark:bg-[#050a14] text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 px-4 py-3 border border-slate-200 dark:border-slate-800 focus:border-orange-500 outline-none transition-colors text-sm"
          />
        </div>
        <select
          defaultValue=""
          className="w-full rounded-xl bg-slate-50 dark:bg-[#050a14] text-slate-900 dark:text-white px-4 py-3 border border-slate-200 dark:border-slate-800 focus:border-orange-500 outline-none transition-colors text-sm"
        >
          <option value="" disabled>
            Select a Service
          </option>
          <option value="frontend">Frontend Development</option>
          <option value="backend">Backend Development</option>
          <option value="fullstack">Full Stack Development</option>
        </select>
        <textarea
          required
          rows={5}
          placeholder="Tell me about your project..."
          className="w-full rounded-xl bg-slate-50 dark:bg-[#050a14] text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 px-4 py-3 border border-slate-200 dark:border-slate-800 focus:border-orange-500 outline-none transition-colors text-sm"
        />
        <button
          type="submit"
          disabled
          className="btn-primary px-8 py-3 text-sm opacity-50 cursor-not-allowed"
        >
          Send Message
        </button>
      </form>
    </div>
  );
};

export default ContactForm;
