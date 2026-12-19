import { contactData } from "@/Data/data";
import React from "react";
import { FaEnvelope, FaMapMarkerAlt, FaPhone } from "react-icons/fa";

const items = [
  {
    label: "Phone",
    value: contactData.phone,
    Icon: FaPhone,
    href: `tel:${contactData.phone.replace(/[^+\d]/g, "")}`,
  },
  {
    label: "Email Address",
    value: contactData.email,
    Icon: FaEnvelope,
    href: `mailto:${contactData.email}`,
  },
  {
    label: "Location",
    value: contactData.address,
    Icon: FaMapMarkerAlt,
    href: null,
  },
];

const ContactInfo = () => {
  return (
    <div className="space-y-5">
      {items.map(({ label, value, Icon, href }) => (
        <div key={label} className="surface-card p-6 flex items-center gap-5">
          <div className="w-12 h-12 rounded-xl bg-orange-100 dark:bg-orange-500/15 text-orange-600 dark:text-orange-400 flex items-center justify-center shrink-0">
            <Icon className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {label}
            </p>
            {href ? (
              <a
                href={href}
                className="mt-1 block text-base sm:text-lg font-bold text-slate-900 dark:text-white hover:text-orange-600 dark:hover:text-orange-400 transition-colors"
              >
                {value}
              </a>
            ) : (
              <p className="mt-1 text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                {value}
              </p>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default ContactInfo;
