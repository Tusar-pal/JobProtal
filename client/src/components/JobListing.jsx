import React, { useContext, useEffect, useState } from "react";
import { AppContext } from "../context/AppContext";
import { assets, JobCategories, JobLocations } from "../assets/assets";
import JobCard from "./JobCard";

const JobListing = () => {
  const { searchFilter, setSearchFilter, jobs = [] } = useContext(AppContext);

  const [showFilter, setShowFilter] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  const [filteredJobs, setFilteredJobs] = useState(jobs);

 
const [selectedCategories, setSelectedCategories] = useState([]);
const [selectedLocations, setSelectedLocations] = useState([]);

const handleCategoryChange = (category) => {
  setSelectedCategories((prev) =>
    prev.includes(category)
      ? prev.filter((item) => item !== category)
      : [...prev, category],
  );
};

const handleLocationsChange = (location) => {
  setSelectedLocations((prev) =>
    prev.includes(location)
      ? prev.filter((item) => item !== location)
      : [...prev, location],
  );
};



  useEffect(() => {
    const matchesCategory = (job) =>
      selectedCategories.length === 0 ||
      selectedCategories.includes(job.category);

    const matchesLocation = (job) =>
      selectedLocations.length === 0 ||
      selectedLocations.includes(job.location);

    const matchesTitle = (job) =>
      searchFilter.title === "" ||
      job.title.toLowerCase().includes(searchFilter.title.toLowerCase());

    const matchesSearchLocations = (job) =>
      searchFilter.location === "" ||
      job.location.toLowerCase().includes(searchFilter.location.toLowerCase());

    const newFilterJobs = jobs
      .slice()
      .reverse()
      .filter(
        (job) =>
          matchesCategory(job) &&
          matchesLocation(job) &&
          matchesTitle(job) &&
          matchesSearchLocations(job),
      );

      setFilteredJobs(newFilterJobs)
      setCurrentPage(1)
  }, [jobs,selectedCategories,selectedLocations,searchFilter]);

  return (
    <div className="min-h-screen w-full bg-slate-50 text-slate-800 transition-colors duration-300 dark:bg-slate-950 dark:text-slate-100">
      <div className="container mx-auto my-0 flex flex-col gap-8 px-4 py-8 sm:py-10 lg:flex-row 2xl:px-20">
        {/* ================= SIDEBAR ================= */}
        <aside className="w-full shrink-0 space-y-6 lg:w-1/4">
          {/* Current Search */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-colors duration-300 dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 dark:bg-blue-950">
                <img
                  src={assets.search_icon}
                  alt=""
                  className="h-5 w-5 object-contain"
                />
              </div>

              <div>
                <h3 className="text-base font-semibold text-slate-800 dark:text-white">
                  Current Search
                </h3>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  Your job preferences
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {searchFilter.title && (
                <span className="inline-flex max-w-full items-center gap-2 rounded-lg border border-blue-200 bg-blue-50 px-3 py-2 text-sm font-medium text-blue-700 dark:border-blue-900 dark:bg-blue-950 dark:text-blue-300">
                  <span className="break-all">{searchFilter.title}</span>

                  <button
                    type="button"
                    onClick={() =>
                      setSearchFilter((prev) => ({
                        ...prev,
                        title: "",
                      }))
                    }
                    className="shrink-0 rounded-full p-1 transition-colors hover:bg-blue-100 dark:hover:bg-blue-900"
                    aria-label="Remove job title"
                  >
                    <img src={assets.cross_icon} alt="" className="h-3 w-3" />
                  </button>
                </span>
              )}

              {searchFilter.location && (
                <span className="inline-flex max-w-full items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm font-medium text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950 dark:text-emerald-300">
                  <span className="break-all">{searchFilter.location}</span>

                  <button
                    type="button"
                    onClick={() =>
                      setSearchFilter((prev) => ({
                        ...prev,
                        location: "",
                      }))
                    }
                    className="shrink-0 rounded-full p-1 transition-colors hover:bg-emerald-100 dark:hover:bg-emerald-900"
                    aria-label="Remove location"
                  >
                    <img src={assets.cross_icon} alt="" className="h-3 w-3" />
                  </button>
                </span>
              )}

              {!searchFilter.title && !searchFilter.location && (
                <div className="w-full rounded-xl border border-dashed border-slate-300 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800">
                  <div className="flex items-start gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-900">
                      <img
                        src={assets.search_icon}
                        alt=""
                        className="h-4 w-4 object-contain opacity-60"
                      />
                    </div>

                    <div>
                      <p className="text-sm font-medium text-slate-700 dark:text-slate-200">
                        No filters selected
                      </p>
                      <p className="mt-1 text-xs leading-5 text-slate-500 dark:text-slate-400">
                        Search by job title or location to get started.
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          <button
            onClick={(e) => setShowFilter((prev) => !prev)}
            className="px-6 py-1.5 rounded border border-gray-400 lg:hidden"
          >
            {showFilter ? "Close" : "Filters"}
          </button>

          {/* Job Categories */}
          <div
            className={`${showFilter ? "block" : "hidden"} rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-colors duration-300 dark:border-slate-800 dark:bg-slate-900 lg:block`}
          >
            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-950 dark:text-blue-400">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.8}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4 5h16M7 12h10m-7 7h4"
                  />
                </svg>
              </div>

              <div>
                <h3 className="text-base font-semibold text-slate-800 dark:text-white">
                  Job Categories
                </h3>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  Explore your interests
                </p>
              </div>
            </div>

            <ul className="space-y-1">
              {JobCategories.map((category) => (
                <li key={category}>
                  <label
                    key={category}
                    className="group flex cursor-pointer items-center gap-3 rounded-xl border border-transparent px-3 py-3 transition-colors hover:border-blue-100 hover:bg-blue-50 dark:hover:border-slate-700 dark:hover:bg-slate-800"
                  >
                    <input
                      type="checkbox"
                      name="category"
                      value={category}
                      checked={selectedCategories.includes(category)}
                      onChange={() => handleCategoryChange(category)}
                      className="h-4 w-4 shrink-0 cursor-pointer accent-blue-600"
                    />

                    <span className="cursor-pointer text-sm text-slate-600 dark:text-slate-300">
                      {category}
                    </span>
                  </label>
                </li>
              ))}
            </ul>
          </div>

          {/* Job Locations */}
          <div
            className={`${showFilter ? "block" : "hidden"} rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-colors duration-300 dark:border-slate-800 dark:bg-slate-900 lg:block`}
          >
            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-950 dark:text-indigo-400">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.8}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"
                  />
                  <circle cx="12" cy="10" r="2.5" />
                </svg>
              </div>

              <div>
                <h3 className="text-base font-semibold text-slate-800 dark:text-white">
                  Job Location
                </h3>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  Find opportunities near you
                </p>
              </div>
            </div>

            <ul className="space-y-1">
              {JobLocations.map((location) => (
                <li key={location}>
                  <label className="group flex cursor-pointer items-center gap-3 rounded-xl border border-transparent px-3 py-3 transition-colors hover:border-indigo-100 hover:bg-indigo-50 dark:hover:border-slate-700 dark:hover:bg-slate-800">
                    <input
                      type="checkbox"
                      name="location"
                      value={location}
                      className="h-4 w-4 cursor-pointer accent-blue-600"
                      onChange={() => handleLocationsChange(location)}
                      checked={selectedLocations.includes(location)}
                    />

                    <span className="text-sm text-slate-600 transition-colors group-hover:text-indigo-700 dark:text-slate-300 dark:group-hover:text-indigo-400">
                      {location}
                    </span>
                  </label>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        {/* ================= JOB LISTINGS ================= */}
        <section
          className="w-full min-w-0 lg:w-3/4"
          aria-labelledby="#job-list"
        >
          {/* Header */}
          <div className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="mb-3 flex items-center gap-2">
                <span className="h-1 w-7 rounded-full bg-blue-600" />

                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-600 dark:text-blue-400">
                  Explore opportunities
                </span>
              </div>

              <h2
                id="#job-list"
                className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-3xl"
              >
                Latest Jobs
                <span className="ml-1 text-blue-600 dark:text-blue-400">.</span>
              </h2>

              <p className="mt-2 max-w-lg text-sm leading-6 text-slate-500 dark:text-slate-400 sm:text-base">
                Discover new opportunities and find the right role for your next
                career move.
              </p>
            </div>
          </div>

          {/* Divider */}
          <div className="mb-6 h-px bg-slate-200 dark:bg-slate-800" />

          {/* Jobs Grid / Empty State */}
          {filteredJobs.length > 0 ? (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {filteredJobs
                .slice((currentPage - 1) * 6, currentPage * 6)
                .map((job, index) => (
                  <JobCard key={job._id || index} job={job} />
                ))}
            </div>
          ) : (
            <div className="flex min-h-72 flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center transition-colors duration-300 dark:border-slate-800 dark:bg-slate-900">
              <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 dark:bg-slate-800">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-8 w-8 text-blue-600 dark:text-blue-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                >
                  <circle cx="11" cy="11" r="7" />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="m16 16 4 4"
                  />
                </svg>
              </div>

              <h3 className="text-lg font-semibold text-slate-800 dark:text-white">
                No jobs found
              </h3>

              <p className="mt-2 max-w-sm text-sm leading-6 text-slate-500 dark:text-slate-400">
                Try changing your search keywords or location to explore more
                opportunities.
              </p>

              {(searchFilter.title || searchFilter.location) && (
                <button
                  type="button"
                  onClick={() =>
                    setSearchFilter({
                      title: "",
                      location: "",
                    })
                  }
                  className="mt-5 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-slate-900"
                >
                  Clear search
                </button>
              )}
            </div>
          )}

          {/* Pagination */}
          {filteredJobs.length > 0 && (
            <div className="mt-10 flex items-center justify-center gap-2">
              {/* Previous */}
              <a
                href="#job-list"
                onClick={(e) => {
                  e.preventDefault();
                  setCurrentPage((prev) => Math.max(prev - 1, 1));
                }}
                className={`flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 bg-white transition hover:border-blue-500 hover:bg-blue-600 dark:border-gray-700 dark:bg-slate-900 dark:hover:bg-blue-600 ${
                  currentPage === 1 ? "pointer-events-none opacity-40" : ""
                }`}
              >
                <img
                  src={assets.left_arrow_icon}
                  alt="Previous"
                  className="w-4"
                />
              </a>

              {Array.from({ length: Math.ceil(filteredJobs.length / 6) }).map(
                (_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentPage(index + 1)}
                    className={`h-10 w-10 rounded-full text-sm font-semibold transition ${
                      currentPage === index + 1
                        ? "bg-blue-600 text-white shadow-md shadow-blue-500/30"
                        : "text-gray-600 hover:bg-blue-100 dark:text-gray-300 dark:hover:bg-slate-800"
                    }`}
                  >
                    {index + 1}
                  </button>
                ),
              )}

              {/* Next */}
              <a
                href="#job-list"
                onClick={(e) => {
                  e.preventDefault();
                  setCurrentPage((prev) =>
                    Math.min(prev + 1, Math.ceil(filteredJobs.length / 6)),
                  );
                }}
                className={`flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 bg-white transition hover:border-blue-500 hover:bg-blue-600 dark:border-gray-700 dark:bg-slate-900 dark:hover:bg-blue-600 ${
                  currentPage === Math.ceil(filteredJobs.length / 6)
                    ? "pointer-events-none opacity-40"
                    : ""
                }`}
              >
                <img src={assets.right_arrow_icon} alt="Next" className="w-4" />
              </a>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default JobListing;
