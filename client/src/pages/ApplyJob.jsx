
import React, { useContext, useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const ApplyJob = () => {
  const { id } = useParams();
  const { jobs = [] } = useContext(AppContext);

  const [jobData, setJobData] = useState(null);

  useEffect(() => {
    const job = jobs.find((item) => item._id === id);
    setJobData(job || null);
  }, [id, jobs]);

  if (!jobData) {
    return (
      <>
        <Navbar />
        <main className="flex min-h-[60vh] items-center justify-center bg-slate-50 dark:bg-slate-950">
          <p className="text-sm text-slate-500">
            {jobs.length === 0 ? "Loading job details..." : "Job not found."}
          </p>
        </main>
        <Footer />
      </>
    );
  }

  const companyName =
    jobData.companyId?.name || jobData.companyName || "Company";

  const companyLogo =
    jobData.companyId?.image || jobData.companyLogo || "";

  const relatedJobs = jobs
    .filter((job) => {
      if (job._id === jobData._id) return false;

      const currentCompany =
        jobData.companyId?._id || jobData.companyId;

      const otherCompany = job.companyId?._id || job.companyId;

      return (
        currentCompany &&
        otherCompany &&
        String(currentCompany) === String(otherCompany)
      );
    })
    .slice(0, 3);

  const renderDescription = (content, fallback) => {
    if (!content) {
      return <p>{fallback}</p>;
    }

    return (
      <div
        className="job-description"
        dangerouslySetInnerHTML={{ __html: content }}
      />
    );
  };

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-slate-50/70 px-4 py-8 text-slate-800 dark:bg-slate-950 dark:text-slate-100 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">

          {/* Breadcrumb */}
          <div className="mb-6 flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
            <Link to="/" className="transition hover:text-blue-600">
              Home
            </Link>
            <span>/</span>
            <span className="text-slate-700 dark:text-slate-200">
              Job Details
            </span>
          </div>

          {/* Job Header */}
          <section className="relative overflow-hidden rounded-2xl border border-blue-100 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="h-1.5 bg-gradient-to-r from-blue-600 via-indigo-500 to-sky-400" />

            <div className="p-5 sm:p-8">
              <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">

                <div className="flex min-w-0 items-start gap-4 sm:gap-5">
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-slate-100 bg-slate-50 sm:h-20 sm:w-20 dark:border-slate-700 dark:bg-slate-800">
                    {companyLogo ? (
                      <img
                        src={companyLogo}
                        alt={companyName}
                        className="h-full w-full object-contain p-2"
                      />
                    ) : (
                      <span className="text-3xl font-bold text-blue-600">
                        {companyName.charAt(0)}
                      </span>
                    )}
                  </div>

                  <div className="min-w-0">
                    <span className="inline-flex items-center rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                      Job Opportunity
                    </span>

                    <h1 className="mt-3 text-xl font-bold tracking-tight text-slate-900 sm:text-2xl lg:text-3xl dark:text-white">
                      {jobData.title}
                    </h1>

                    <p className="mt-2 text-sm font-medium text-slate-500 dark:text-slate-400">
                      {companyName}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2">
                      <span className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
                        <span className="text-blue-600">⌖</span>
                        {jobData.location || "Location not specified"}
                      </span>

                      <span className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
                        <span className="text-blue-600">◷</span>
                        {jobData.level || "Experience not specified"}
                      </span>

                      <span className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
                        <span className="text-blue-600">₹</span>
                        {jobData.salary || "Salary not specified"}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex shrink-0 flex-col gap-3 md:items-end">
                  <a
                    href="#apply"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-7 py-3 text-sm font-semibold text-white shadow-sm shadow-blue-200 transition duration-200 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-md dark:shadow-none"
                  >
                    Apply Now
                    <span aria-hidden="true">→</span>
                  </a>

                  <p className="text-xs text-slate-400">
                    {jobData.createdAt
                      ? `Posted ${new Date(
                          jobData.createdAt
                        ).toLocaleDateString()}`
                      : "Explore this opportunity"}
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Main Layout */}
          <div className="mt-8 grid grid-cols-1 items-start gap-8 lg:grid-cols-3">

            {/* Job Information */}
            <div className="min-w-0 space-y-6 lg:col-span-2">

              {/* Description */}
              <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7 dark:border-slate-800 dark:bg-slate-900">
                <div className="mb-5 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-lg text-blue-600 dark:bg-blue-950">
                    <span>▤</span>
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                      Job Description
                    </h2>
                    <p className="mt-1 text-xs text-slate-400">
                      About this position
                    </p>
                  </div>
                </div>

                <div className="text-sm leading-7 text-slate-600 dark:text-slate-300">
                  {renderDescription(
                    jobData.description,
                    "No job description available."
                  )}
                </div>
              </section>

              {/* Responsibilities */}
              <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7 dark:border-slate-800 dark:bg-slate-900">
                <div className="mb-5 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-lg text-indigo-600 dark:bg-indigo-950">
                    <span>✓</span>
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                      Key Responsibilities
                    </h2>
                    <p className="mt-1 text-xs text-slate-400">
                      What you will do
                    </p>
                  </div>
                </div>

                <div className="text-sm leading-7 text-slate-600 dark:text-slate-300">
                  {renderDescription(
                    jobData.responsibilities,
                    "Responsibilities will be discussed during the interview."
                  )}
                </div>
              </section>

              {/* Skills */}
              <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7 dark:border-slate-800 dark:bg-slate-900">
                <div className="mb-5 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-lg text-emerald-600 dark:bg-emerald-950">
                    <span>✳</span>
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                      Skills Required
                    </h2>
                    <p className="mt-1 text-xs text-slate-400">
                      Skills for this role
                    </p>
                  </div>
                </div>

                {Array.isArray(jobData.skills) &&
                jobData.skills.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {jobData.skills.map((skill, index) => (
                      <span
                        key={index}
                        className="rounded-lg border border-blue-100 bg-blue-50 px-3 py-2 text-xs font-medium text-blue-700 transition hover:border-blue-300 dark:border-blue-900 dark:bg-blue-950 dark:text-blue-300"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm leading-7 text-slate-500 dark:text-slate-400">
                    Relevant technical knowledge and good communication skills.
                  </p>
                )}
              </section>

              
{/* Application Form */}
<section
  id="apply"
  className="scroll-mt-24 rounded-2xl border border-blue-100 bg-gradient-to-r from-blue-50 to-indigo-50 p-6 sm:p-8 dark:border-slate-800 dark:from-slate-900 dark:to-slate-900"
>
  <h2 className="text-lg font-bold text-slate-900 dark:text-white">
    Apply for this Job
  </h2>

  <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
    Fill in your details to apply for this opportunity.
  </p>

  <form
    className="mt-6 space-y-4"
    onSubmit={(e) => {
      e.preventDefault();
      alert("Application received! Backend integration is pending.");
    }}
  >
    <div>
      <label className="mb-1 block text-sm font-medium">Full Name</label>
      <input
        type="text"
        required
        placeholder="Enter your full name"
        className="w-full rounded-lg border p-3 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
      />
    </div>

    <div>
      <label className="mb-1 block text-sm font-medium">Email Address</label>
      <input
        type="email"
        required
        placeholder="Enter your email"
        className="w-full rounded-lg border p-3 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
      />
    </div>

    <div>
      <label className="mb-1 block text-sm font-medium">Phone Number</label>
      <input
        type="tel"
        required
        placeholder="Enter your phone number"
        className="w-full rounded-lg border p-3 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
      />
    </div>

    <div>
      <label className="mb-1 block text-sm font-medium">Resume URL</label>
      <input
        type="url"
        required
        placeholder="Paste your resume link"
        className="w-full rounded-lg border p-3 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
      />
    </div>

    <button
      type="submit"
      className="rounded-xl bg-blue-600 px-7 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
    >
      Submit Application →
    </button>
  </form>
</section>

            </div>

            {/* Related Jobs Sidebar */}
            <aside className="min-w-0 lg:sticky lg:top-6">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-base font-bold text-slate-900 dark:text-white">
                  More Jobs
                </h2>
                <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-600 dark:bg-blue-950 dark:text-blue-300">
                  {relatedJobs.length} jobs
                </span>
              </div>

              <div className="space-y-4">
                {relatedJobs.length > 0 ? (
                  relatedJobs.map((job) => {
                    const relatedCompany =
                      job.companyId?.name ||
                      job.companyName ||
                      companyName;

                    const relatedLogo =
                      job.companyId?.image ||
                      job.companyLogo ||
                      companyLogo;

                    return (
                      <article
                        key={job._id}
                        className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-700"
                      >
                        <div className="flex items-start gap-3">
                          <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-slate-100 bg-slate-50 dark:border-slate-700 dark:bg-slate-800">
                            {relatedLogo ? (
                              <img
                                src={relatedLogo}
                                alt={relatedCompany}
                                className="h-full w-full object-contain p-1"
                              />
                            ) : (
                              <span className="text-lg font-bold text-blue-600">
                                {relatedCompany.charAt(0)}
                              </span>
                            )}
                          </div>

                          <div className="min-w-0 pt-1">
                            <h3 className="text-sm font-bold text-slate-800 transition group-hover:text-blue-600 dark:text-white">
                              {job.title}
                            </h3>
                            <p className="mt-1 text-xs text-slate-400">
                              {relatedCompany}
                            </p>
                          </div>
                        </div>

                        <div className="mt-4 flex flex-wrap gap-2">
                          <span className="rounded-md bg-blue-50 px-2.5 py-1.5 text-[11px] font-medium text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                            {job.location || "Remote"}
                          </span>

                          <span className="rounded-md bg-orange-50 px-2.5 py-1.5 text-[11px] font-medium text-orange-700 dark:bg-orange-950 dark:text-orange-300">
                            {job.level || "Entry Level"}
                          </span>
                        </div>

                        <div className="job-description mt-4 line-clamp-3 text-xs leading-6 text-slate-500 dark:text-slate-400">
                          {renderDescription(
                            job.description,
                            "Explore this job opportunity."
                          )}
                        </div>

                        <div className="mt-5 flex gap-2">
                          <Link
                            to={`/apply/${job._id}`}
                            className="flex-1 rounded-lg bg-blue-600 px-3 py-2.5 text-center text-xs font-semibold text-white transition hover:bg-blue-700"
                          >
                            Apply Now
                          </Link>

                          <Link
                            to={`/apply/${job._id}`}
                            className="flex-1 rounded-lg border border-slate-200 px-3 py-2.5 text-center text-xs font-semibold text-slate-600 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                          >
                            Details
                          </Link>
                        </div>
                      </article>
                    );
                  })
                ) : (
                  <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-6 text-center dark:border-slate-700 dark:bg-slate-900">
                    <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
                      No related jobs available
                    </p>
                    <p className="mt-2 text-xs leading-5 text-slate-400">
                      Explore other opportunities to find your next role.
                    </p>
                    <Link
                      to="/"
                      className="mt-4 inline-block text-sm font-semibold text-blue-600 hover:text-blue-700"
                    >
                      Browse all jobs →
                    </Link>
                  </div>
                )}
              </div>
            </aside>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
};

export default ApplyJob;
