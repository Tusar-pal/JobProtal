import React, { useContext } from "react";
import { AppContext } from "../context/AppContext";
import { assets, JobCategories, JobLocations } from "../assets/assets";
import JobCard from "./JobCard";

const JobListing = () => {
  const { isSearched, searchFilter, setSearchFilter,jobs } = useContext(AppContext);

  return (
    <div className="container mx-auto px-4 2xl:px-20 my-8 flex flex-col lg:flex-row max-lg:space-y-8 py-8">
      {/* Sidebar */}
      <div className="w-full lg:w-1/4 bg-white px-4">
        {/* Current Search */}

        {/* Current Search */}
        <div className="mb-7 bg-white border border-gray-200 rounded-2xl p-5 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 flex items-center justify-center rounded-xl bg-blue-50">
              <img src={assets.search_icon} alt="Search" className="w-5 h-5" />
            </div>

            <div>
              <h3 className="text-base font-semibold text-gray-800">
                Current Search
              </h3>
              <p className="text-xs text-gray-400 mt-0.5">
                Your selected job preferences
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2.5">
            {searchFilter.title && (
              <span className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 border border-blue-200 px-3.5 py-2 rounded-lg text-sm font-medium transition-colors hover:bg-blue-100">
                <span>{searchFilter.title}</span>

                <button
                  type="button"
                  onClick={() =>
                    setSearchFilter((prev) => ({
                      ...prev,
                      title: "",
                    }))
                  }
                  className="flex items-center justify-center rounded-full hover:bg-blue-200 p-0.5"
                  aria-label="Remove job title"
                >
                  <img src={assets.cross_icon} alt="" className="w-3 h-3" />
                </button>
              </span>
            )}

            {searchFilter.location && (
              <span className="inline-flex items-center gap-2 bg-green-50 text-green-700 border border-green-200 px-3.5 py-2 rounded-lg text-sm font-medium transition-colors hover:bg-green-100">
                <span>{searchFilter.location}</span>

                <button
                  type="button"
                  onClick={() =>
                    setSearchFilter((prev) => ({
                      ...prev,
                      location: "",
                    }))
                  }
                  className="flex items-center justify-center rounded-full hover:bg-green-200 p-0.5"
                  aria-label="Remove location"
                >
                  <img src={assets.cross_icon} alt="" className="w-3 h-3" />
                </button>
              </span>
            )}

            {!searchFilter.title && !searchFilter.location && (
              <div className="w-full flex items-center gap-3 bg-gray-50 border border-dashed border-gray-300 rounded-xl p-4">
                <div className="w-9 h-9 rounded-full bg-white border border-gray-200 flex items-center justify-center">
                  <img
                    src={assets.search_icon}
                    alt=""
                    className="w-4 h-4 opacity-50"
                  />
                </div>

                <div>
                  <p className="text-sm font-medium text-gray-600">
                    No filters selected
                  </p>
                  <p className="text-xs text-gray-400 mt-1">
                    Search by job title or location to get started.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Category Filter */}

        {/* Search by Categories */}
        <div className="hidden lg:block bg-white rounded-2xl border border-gray-200 p-5 shadow-sm hover:shadow-md transition-shadow duration-300">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-10 flex items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-5 h-5"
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
              <h4 className="text-base font-bold text-gray-800">
                Job Categories
              </h4>
              <p className="text-xs text-gray-400 mt-0.5">
                Explore your interests
              </p>
            </div>
          </div>

          <ul className="space-y-2">
            {JobCategories.map((category, index) => (
              <li key={index}>
                <label className="group flex items-center gap-3 p-3 rounded-xl cursor-pointer border border-transparent hover:border-blue-100 hover:bg-blue-50/70 transition-all duration-200">
                  <input
                    type="checkbox"
                    name="category"
                    value={category}
                    className="w-4 h-4 accent-blue-600 cursor-pointer"
                  />

                  <span className="text-sm text-gray-600 group-hover:text-blue-700 font-medium transition-colors">
                    {category}
                  </span>
                </label>
              </li>
            ))}
          </ul>
        </div>

        {/* Search by Location */}
        <div className="hidden lg:block bg-white rounded-2xl border border-gray-200 p-5 mt-6 shadow-sm hover:shadow-md transition-shadow duration-300">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-10 flex items-center justify-center rounded-xl bg-purple-50 text-purple-600">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-5 h-5"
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
              <h4 className="text-base font-bold text-gray-800">
                Job Location
              </h4>
              <p className="text-xs text-gray-400 mt-0.5">
                Find opportunities near you
              </p>
            </div>
          </div>

          <ul className="space-y-2">
            {JobLocations.map((location, index) => (
              <li key={index}>
                <label className="group flex items-center gap-3 p-3 rounded-xl cursor-pointer border border-transparent hover:border-purple-100 hover:bg-purple-50/70 transition-all duration-200">
                  <input
                    type="checkbox"
                    name="location"
                    value={location}
                    className="w-4 h-4 accent-purple-600 cursor-pointer"
                  />

                  <span className="text-sm text-gray-600 group-hover:text-purple-700 font-medium transition-colors">
                    {location}
                  </span>
                </label>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Job Listings */}

      <section className="w-full lg:w-3/4 text-gray-800 max-lg:px-4">
        <h3 className="font-medium text-3xl py-2" id="job-list">
          Latest jobs
        </h3>
        <p className="mb-8">Get your desired job from top companies</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
            {jobs.map((job,index)=>(
                <JobCard key={index} job={job} />
            ))}
        </div>
      </section>
    </div>
  );
};

export default JobListing;
