import React from "react";
import { assets } from "../assets/assets";

const JobCard = ({ job }) => {
  return (
    <div className="group relative bg-white border border-gray-200 rounded-2xl p-5 sm:p-6 shadow-sm hover:shadow-xl hover:border-blue-200 transition-all duration-300 overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute -right-10 -top-10 w-32 h-32 bg-blue-50 rounded-full opacity-70 group-hover:scale-150 transition-transform duration-500" />

      {/* Header */}
      <div className="relative flex items-start gap-4 mb-5">
        <div className="w-14 h-14 shrink-0 rounded-xl bg-gradient-to-br from-blue-50 to-indigo-100 border border-blue-100 flex items-center justify-center">
          <img
            src={assets.company_icon}
            alt="Company"
            className="w-8 h-8 object-contain"
          />
        </div>

        <div className="flex-1 min-w-0">
          <h3 className="text-lg font-bold text-gray-800 group-hover:text-blue-700 transition-colors line-clamp-2">
            {job.title}
          </h3>

          <p className="text-sm text-gray-400 mt-1">
            Explore this opportunity at NextHire
          </p>
        </div>

        <span className="hidden sm:inline-flex items-center gap-1.5 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full border border-blue-100">
          <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
          Open Role
        </span>
      </div>

      {/* Job Information */}
      <div className="relative flex flex-wrap gap-2 mb-5">
        <span className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-medium px-3 py-2 rounded-lg">
          <span>📍</span>
          {job.location}
        </span>

        <span className="inline-flex items-center gap-2 bg-purple-50 text-purple-700 text-xs font-medium px-3 py-2 rounded-lg">
          <span>💼</span>
          {job.level}
        </span>
      </div>

      {/* Description */}
      <div
        className="relative text-sm text-gray-500 leading-6 mb-6 line-clamp-3"
        dangerouslySetInnerHTML={{
          __html: job.description
            ? job.description.slice(0, 180) + "..."
            : "No job description available.",
        }}
      />

      {/* Divider */}
      <div className="border-t border-gray-100 mb-5" />

      {/* Actions */}
      <div className="relative flex flex-col sm:flex-row gap-3">
        <button
          type="button"
          className="flex-1 inline-flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white text-sm font-semibold px-5 py-3 rounded-xl shadow-md shadow-blue-100 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200"
        >
          Apply Now
          <span>→</span>
        </button>

        <button
          type="button"
          className="flex-1 inline-flex items-center justify-center gap-2 border border-gray-200 hover:border-blue-300 hover:bg-blue-50 text-gray-700 hover:text-blue-700 text-sm font-semibold px-5 py-3 rounded-xl transition-all duration-200"
        >
          Learn More
          <span>↗</span>
        </button>
      </div>
    </div>
  );
};

export default JobCard;
