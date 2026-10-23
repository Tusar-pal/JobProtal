import React, { useContext, useRef } from "react";
import { assets } from "../assets/assets";
import { AppContext } from "../context/AppContext";

const Hero = () => {
  const { setSearchFilter, setIsSearched } = useContext(AppContext);

  const titleRef = useRef(null);
  const locationRef = useRef(null);

  const onSearch = (e) => {
    e.preventDefault();

    const title = titleRef.current?.value?.trim() || "";
    const location = locationRef.current?.value?.trim() || "";

    setSearchFilter({ title, location });
    setIsSearched(true);
  };

  return (
    <section className="container 2xl:px-20 mx-auto px-2 sm:px-4 my-8 sm:my-12">
      {/* Hero Banner */}
      <div className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950 text-white rounded-3xl px-5 py-14 sm:py-20 lg:py-24 text-center shadow-2xl shadow-blue-950/20">
        {/* Decorative Background */}
        <div className="absolute -top-24 -left-20 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-32 -right-10 w-80 h-80 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-4xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/15 backdrop-blur-md text-blue-200 text-xs sm:text-sm font-medium mb-6">
            <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
            Find your future with NextHire
          </div>

          {/* Heading */}
          <h1 className="text-3xl sm:text-4xl lg:text-6xl font-bold tracking-tight leading-tight mb-5">
            Discover Your
            <span className="block mt-2 bg-gradient-to-r from-blue-300 via-cyan-200 to-indigo-300 bg-clip-text text-transparent">
              Dream Career
            </span>
          </h1>

          <p className="max-w-2xl mx-auto text-sm sm:text-base text-blue-100/80 leading-7 px-2 mb-9">
            Explore exciting opportunities, connect with leading companies, and
            take the next step toward a career you'll love.
          </p>

          {/* Search Form */}
          <form
            onSubmit={onSearch}
            className="max-w-3xl mx-auto bg-white dark:bg-gray-900 rounded-2xl sm:rounded-full p-2 shadow-2xl shadow-black/20 flex flex-col sm:flex-row gap-2 sm:gap-0"
          >
            {/* Job Title */}
            <div className="flex flex-1 items-center gap-3 px-4 py-3 sm:py-2 min-w-0">
              <div className="w-10 h-10 shrink-0 rounded-xl bg-blue-50 dark:bg-blue-500/15 flex items-center justify-center">
                <img
                  src={assets.search_icon}
                  alt=""
                  className="w-5 h-5 object-contain"
                />
              </div>

              <div className="flex-1 min-w-0 text-left">
                <label className="block text-xs font-semibold text-gray-500 dark:text-gray-400 mb-1">
                  Job Title
                </label>
                <input
                  type="text"
                  placeholder="e.g. React Developer"
                  ref={titleRef}
                  className="w-full text-sm text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 outline-none bg-transparent"
                />
              </div>
            </div>

            <div className="hidden sm:block w-px bg-gray-200 dark:bg-gray-700 my-3" />
            <div className="sm:hidden h-px bg-gray-100 dark:bg-gray-700 mx-3" />

            {/* Location */}
            <div className="flex flex-1 items-center gap-3 px-4 py-3 sm:py-2 min-w-0">
              <div className="w-10 h-10 shrink-0 rounded-xl bg-indigo-50 dark:bg-indigo-500/15 flex items-center justify-center">
                <img
                  src={assets.location_icon}
                  alt=""
                  className="w-5 h-5 object-contain"
                />
              </div>

              <div className="flex-1 min-w-0 text-left">
                <label className="block text-xs font-semibold text-gray-500 dark:text-gray-400 mb-1">
                  Location
                </label>
                <input
                  type="text"
                  placeholder="e.g. Kolkata"
                  ref={locationRef}
                  className="w-full text-sm text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 outline-none bg-transparent"
                />
              </div>
            </div>

            {/* Search Button */}
            <button
              type="submit"
              className="shrink-0 inline-flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold text-sm px-7 py-4 sm:py-3 rounded-xl sm:rounded-full shadow-lg shadow-blue-600/20 hover:shadow-blue-600/40 hover:-translate-y-0.5 transition-all duration-300"
            >
              Search Jobs
              <span className="text-lg">→</span>
            </button>
          </form>

          {/* Quick Info */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs sm:text-sm text-blue-100/70">
            <span className="inline-flex items-center gap-2">
              <span className="text-emerald-400">✓</span>
              Easy job search
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="text-emerald-400">✓</span>
              Explore opportunities
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="text-emerald-400">✓</span>
              Build your future
            </span>
          </div>
        </div>
      </div>

      {/* Trusted Companies */}
      <div className="mx-1 mt-6 sm:mt-8 rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 px-5 py-6 sm:px-8 sm:py-7 shadow-sm transition-colors duration-300">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="text-center lg:text-left shrink-0">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-600 dark:text-blue-400 mb-2">
              Our Partners
            </p>
            <h2 className="text-base sm:text-lg font-semibold text-gray-800 dark:text-white">
              Trusted by leading brands
            </h2>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-5 sm:gap-x-10 lg:gap-x-12">
            <img
              className="h-5 sm:h-6 w-auto max-w-24 object-contain cursor-pointer opacity-60 hover:opacity-100 grayscale hover:grayscale-0 transition-all duration-300"
              src={assets.microsoft_logo}
              alt="Microsoft"
            />
            <img
              className="h-5 sm:h-6 w-auto max-w-24 object-contain cursor-pointer opacity-60 hover:opacity-100 grayscale hover:grayscale-0 transition-all duration-300"
              src={assets.walmart_logo}
              alt="Walmart"
            />
            <img
              className="h-5 sm:h-6 w-auto max-w-24 object-contain cursor-pointer opacity-60 hover:opacity-100 grayscale hover:grayscale-0 transition-all duration-300"
              src={assets.accenture_logo}
              alt="Accenture"
            />
            <img
              className="h-5 sm:h-6 w-auto max-w-24 object-contain cursor-pointer opacity-60 hover:opacity-100 grayscale hover:grayscale-0 transition-all duration-300"
              src={assets.samsung_logo}
              alt="Samsung"
            />
            <img
              className="h-5 sm:h-6 w-auto max-w-24 object-contain cursor-pointer opacity-60 hover:opacity-100 grayscale hover:grayscale-0 transition-all duration-300"
              src={assets.amazon_logo}
              alt="Amazon"
            />
            <img
              className="h-5 sm:h-6 w-auto max-w-24 object-contain cursor-pointer opacity-60 hover:opacity-100 grayscale hover:grayscale-0 transition-all duration-300"
              src={assets.adobe_logo}
              alt="Adobe"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
