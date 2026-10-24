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

  const companies = [
    { name: "Microsoft", logo: assets.microsoft_logo },
    { name: "Walmart", logo: assets.walmart_logo },
    { name: "Accenture", logo: assets.accenture_logo },
    { name: "Samsung", logo: assets.samsung_logo },
    { name: "Amazon", logo: assets.amazon_logo },
    { name: "Adobe", logo: assets.adobe_logo },
  ];

  return (
    <section className="container mx-auto my-8 px-4 sm:my-12 2xl:px-20">
      {/* Hero */}

      <div className="relative isolate overflow-hidden rounded-2xl border border-slate-800 bg-[#101b32] px-4 py-10 text-white sm:px-8 sm:py-12 lg:px-12 lg:py-14">
        {/* Subtle Background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -top-20 -z-10 h-56 w-56 rounded-full bg-blue-500/[0.09] blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 left-1/4 -z-10 h-56 w-56 rounded-full bg-indigo-400/[0.08] blur-3xl"
        />

        <div className="mx-auto max-w-4xl text-center">
          {/* Eyebrow */}

          {/* Eyebrow */}
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3 py-1.5 text-xs font-medium tracking-wide text-slate-200">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            Your journey to a better career starts here
          </div>

          {/* Heading */}
          <h1 className="text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
            Find Your Next
            <span className="mt-1.5 block text-blue-400">Big Opportunity.</span>
          </h1>

          {/* Description */}
          <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-slate-300 sm:text-base sm:leading-7">
            Discover exciting job opportunities, connect with leading employers,
            and find a role that matches your skills, passion, and ambitions.
            Your next career move starts with NextHire.
          </p>

          {/* Search Form */}
          <form
            onSubmit={onSearch}
            className="mx-auto mt-7 flex max-w-3xl flex-col gap-2 rounded-2xl border border-slate-200 bg-white p-2 shadow-xl shadow-black/10 sm:flex-row sm:items-center sm:rounded-full"
          >
            {/* Job Title */}
            <div className="flex min-w-0 flex-1 items-center gap-3 rounded-xl px-3 py-2 sm:pl-4">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50">
                <img
                  src={assets.search_icon}
                  alt=""
                  className="h-5 w-5 object-contain"
                />
              </div>

              <div className="min-w-0 flex-1 text-left">
                <label
                  htmlFor="job-title"
                  className="mb-1 block text-xs font-semibold text-slate-600"
                >
                  Job title or keyword
                </label>
                <input
                  id="job-title"
                  type="text"
                  ref={titleRef}
                  placeholder="e.g. React Developer"
                  className="w-full bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400"
                />
              </div>
            </div>

            <div className="hidden h-9 w-px bg-slate-200 sm:block" />
            <div className="mx-3 h-px bg-slate-100 sm:hidden" />

            {/* Location */}
            <div className="flex min-w-0 flex-1 items-center gap-3 rounded-xl px-3 py-2 sm:pl-4">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-indigo-50">
                <img
                  src={assets.location_icon}
                  alt=""
                  className="h-5 w-5 object-contain"
                />
              </div>

              <div className="min-w-0 flex-1 text-left">
                <label
                  htmlFor="job-location"
                  className="mb-1 block text-xs font-semibold text-slate-600"
                >
                  Location
                </label>
                <input
                  id="job-location"
                  type="text"
                  ref={locationRef}
                  placeholder="e.g. Kolkata"
                  className="w-full bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400"
                />
              </div>
            </div>

            {/* Search Button */}
            <button
              type="submit"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 focus:ring-offset-white sm:rounded-full"
            >
              Find jobs
              <span aria-hidden="true" className="text-lg">
                →
              </span>
            </button>
          </form>

          {/* Supporting Details */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-slate-300 sm:text-sm">
            <span className="inline-flex items-center gap-2">
              <span className="text-emerald-400">✓</span>
              Discover relevant roles
            </span>

            <span className="inline-flex items-center gap-2">
              <span className="text-emerald-400">✓</span>
              Explore leading companies
            </span>

            <span className="inline-flex items-center gap-2">
              <span className="text-emerald-400">✓</span>
              Take your next step
            </span>
          </div>
        </div>
      </div>

      {/* Company section */}

      <div className="mt-6 rounded-2xl border border-slate-200 bg-white px-5 py-7 transition-colors duration-300 dark:border-slate-800 dark:bg-slate-900 sm:px-8">
        <div className="flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between">
          {/* Heading */}
          <div className="shrink-0 text-center lg:text-left">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-600 dark:text-blue-400">
              Companies to explore
            </p>

            <h2 className="mt-2 text-lg font-semibold tracking-tight text-slate-800 dark:text-white">
              Where great careers begin
            </h2>
          </div>

          {/* Company Logos */}
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-6 sm:gap-x-10 lg:justify-end lg:gap-x-12">
            {companies.map((company) => (
              <div
                key={company.name}
                title={company.name}
                className="flex h-10 min-w-16 items-center justify-center rounded-lg px-2 transition-colors duration-200 hover:bg-slate-50 dark:hover:bg-slate-800"
              >
                <img
                  src={company.logo}
                  alt={company.name}
                  loading="lazy"
                  className="h-6 w-auto max-w-24 object-contain opacity-80 grayscale-0 transition-all duration-200 hover:opacity-100 sm:h-7"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
