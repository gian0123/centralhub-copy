"use client";

import { ReactNode } from "react";
import { Lock, Info } from "lucide-react";

interface ComingSoonCardProps {
  icon: ReactNode;
  iconBg: string;
  title: string;
  description: string;
  scheduledDate: Date | string;
}

export default function ComingSoonCard({
  icon,
  iconBg,
  title,
  description,
  scheduledDate,
}: ComingSoonCardProps) {
  const formattedDate =
    typeof scheduledDate === "string"
      ? new Date(scheduledDate).toLocaleString()
      : scheduledDate.toLocaleString();

  return (
    <div className="relative bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm transition-all duration-300 opacity-70 cursor-not-allowed hover:shadow-sm border border-gray-200 dark:border-gray-700">
      <div className="absolute inset-0 bg-gray-100/40 dark:bg-gray-900/40 rounded-lg backdrop-blur-[1px] pointer-events-none" />

      <div className="flex justify-between items-start mb-4 relative z-10">
        <div
          className={`${iconBg} rounded-lg p-3 flex items-center justify-center w-12 h-12 saturate-0 opacity-70`}
        >
          {icon}
        </div>
        <button
          className="text-gray-300 dark:text-gray-600 cursor-not-allowed"
          aria-label="More information"
          disabled
        >
          <Info size={20} />
        </button>
      </div>

      <h3 className="text-lg font-semibold mb-1 text-gray-500 dark:text-gray-400">
        {title}
      </h3>
      <p className="text-sm mb-4 text-gray-500 dark:text-gray-400">
        {description}
      </p>

      <div className="flex items-center gap-2 text-sm relative z-10">
        <Lock size={16} className="text-gray-400 dark:text-gray-500" />
        <span className="text-gray-500 dark:text-gray-400 font-medium">
          {formattedDate}
        </span>
      </div>

      <div className="absolute top-4 right-4 z-20">
        <span className="inline-block bg-gray-300 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-xs font-semibold px-3 py-1 rounded-full italic">
          Coming Soon
        </span>
      </div>
    </div>
  );
}


