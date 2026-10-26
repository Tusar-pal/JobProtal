import React from "react";
import {
  Cloud,
  Code2,
  Database,
  BarChart3,
  Palette,
  BriefcaseBusiness,
  ShieldCheck,
  Smartphone,
  BrainCircuit,
  Headset,
  Settings,
  Globe,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const jobIcons = [
  { keywords: ["cloud", "devops", "aws"], icon: Cloud },
  { keywords: ["developer", "software", "react", "web"], icon: Code2 },
  { keywords: ["data", "database", "sql"], icon: Database },
  { keywords: ["analyst", "analytics", "business"], icon: BarChart3 },
  { keywords: ["design", "ui", "ux", "graphic"], icon: Palette },
  { keywords: ["manager", "management", "hr"], icon: BriefcaseBusiness },
  { keywords: ["security", "cyber"], icon: ShieldCheck },
  { keywords: ["mobile", "android", "ios"], icon: Smartphone },
  { keywords: ["ai", "machine learning", "ml"], icon: BrainCircuit },
  { keywords: ["support", "customer", "helpdesk"], icon: Headset },
  { keywords: ["engineer", "engineering", "system"], icon: Settings },
  { keywords: ["network", "internet"], icon: Globe },
];

const getJobIcon = (title = "") => {
  const normalizedTitle = title.toLowerCase();

  const matchedJob = jobIcons.find((item) =>
    item.keywords.some((keyword) => normalizedTitle.includes(keyword)),
  );

  return matchedJob?.icon || BriefcaseBusiness;
};

const JobCard = ({ job }) => {
  const description = job.description
    ? job.description.replace(/<[^>]*>/g, "").trim()
    : "No job description available.";

  const JobIcon = getJobIcon(job.title);

  const navigate = useNavigate()

  return (
    <article className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 text-slate-800 transition-all duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 sm:p-6">
      {/* Job Icon */}
      <div className="flex items-start gap-4">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-blue-100 bg-blue-50 text-blue-600 transition-colors group-hover:bg-blue-100 dark:border-slate-700 dark:bg-slate-800 dark:text-blue-400 dark:group-hover:bg-slate-700">
          <JobIcon size={29} strokeWidth={1.7} />
        </div>

        <div className="min-w-0 flex-1">
          <h3 className="line-clamp-2 text-lg font-semibold leading-6 text-slate-800 group-hover:text-blue-700 dark:text-white dark:group-hover:text-blue-400">
            {job.title}
          </h3>

          <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400">
            NextHire · Career opportunity
          </p>
        </div>
      </div>

      {/* Job Details */}
      <div className="mt-6 flex flex-wrap gap-2">
        <span className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
          📍 {job.location || "Location not specified"}
        </span>

        <span className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
          💼 {job.level || "Experience not specified"}
        </span>
      </div>

      {/* Description */}
      <p className="mt-5 line-clamp-3 flex-1 break-words text-sm leading-7 text-slate-500 dark:text-slate-400">
        {description}
      </p>

      {/* Buttons */}
      <div className="mt-6 border-t border-slate-200 pt-5 dark:border-slate-700">
        <div className="flex gap-3">
          <button
            onClick={() => {
              navigate(`/apply-job/${job._id}`); scrollTo(0,0)
            }}
            type="button"
            className="inline-flex min-w-0 flex-1 items-center justify-center gap-2 rounded-xl bg-blue-600 px-3 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-slate-900"
          >
            Apply Now →
          </button>

          <button
            onClick={() => {
              navigate(`/apply-job/${job._id}`); scrollTo(0, 0);
            }}
            type="button"
            className="inline-flex min-w-0 flex-1 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm font-semibold text-blue-600 transition-colors hover:bg-blue-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:border-slate-700 dark:bg-white dark:text-blue-600 dark:hover:bg-slate-100"
          >
            Learn More ↗
          </button>
        </div>
      </div>
    </article>
  );
};

export default JobCard;
