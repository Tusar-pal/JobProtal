
// Create the Application Form page with Personal Information

import React, { useContext, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function ApplicationForm() {
  const { id } = useParams();
  const { jobs = [] } = useContext(AppContext);

  const job = jobs.find((item) => String(item._id) === String(id));
  const [experienceType, setExperienceType] = useState("Fresher");

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-slate-50 px-4 py-10 dark:bg-slate-950">
        <div className="mx-auto max-w-4xl">

          {/* Show selected job information */}
          <div className="mb-8 rounded-2xl bg-blue-600 p-6 text-white shadow-lg">
            <p className="text-sm text-blue-100">
              You are applying for
            </p>

            <h1 className="mt-2 text-2xl font-bold">
              {job ? job.title : "Job Application"}
            </h1>

            <p className="mt-2 text-sm text-blue-100">
              {job ? job.location : "Complete your application below"}
            </p>
          </div>

          {/* Application form heading */}
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
              Application Form
            </h2>

            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
              Please provide your details carefully.
            </p>
          </div>

          {/* Collect candidate personal information */}
          <form
            className="space-y-6"
            onSubmit={(e) => {
              e.preventDefault();
              alert("Application submitted! Backend integration is pending.");
            }}
          >
            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">

              <h3 className="mb-6 text-lg font-bold text-slate-900 dark:text-white">
                1. Personal Information
              </h3>

              <div className="grid gap-5 sm:grid-cols-2">

                <div>
                  <label className="mb-2 block text-sm font-medium">Full Name *</label>
                  <input type="text" required placeholder="Enter your full name"
                    className="w-full rounded-lg border border-slate-300 p-3 dark:border-slate-700 dark:bg-slate-800 dark:text-white" />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium">Email *</label>
                  <input type="email" required placeholder="Enter your email"
                    className="w-full rounded-lg border border-slate-300 p-3 dark:border-slate-700 dark:bg-slate-800 dark:text-white" />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium">Phone Number *</label>
                  <input type="tel" required placeholder="Enter your phone number"
                    className="w-full rounded-lg border border-slate-300 p-3 dark:border-slate-700 dark:bg-slate-800 dark:text-white" />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium">Current Location *</label>
                  <input type="text" required placeholder="City, State"
                    className="w-full rounded-lg border border-slate-300 p-3 dark:border-slate-700 dark:bg-slate-800 dark:text-white" />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium">Date of Birth *</label>
                  <input type="date" required
                    className="w-full rounded-lg border border-slate-300 p-3 dark:border-slate-700 dark:bg-slate-800 dark:text-white" />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium">Gender (Optional)</label>
                  <select defaultValue=""
                    className="w-full rounded-lg border border-slate-300 p-3 dark:border-slate-700 dark:bg-slate-800 dark:text-white">
                    <option value="">Select Gender</option>
                    <option value="Female">Female</option>
                    <option value="Male">Male</option>
                    <option value="Other">Other</option>
                    <option value="Prefer not to say">Prefer not to say</option>
                  </select>
                </div>

              </div>
            </section>

            
Add Class 10th, Class 12th/Diploma and Undergraduate details

{/* 2. Class 10th Details */}
<section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
  <h3 className="mb-6 text-lg font-bold text-slate-900 dark:text-white">
    2. Class 10th Details
  </h3>

  <div className="grid gap-5 sm:grid-cols-2">
    <input type="text" required placeholder="School Name *"
      className="rounded-lg border border-slate-300 p-3 dark:border-slate-700 dark:bg-slate-800" />

    <input type="text" required placeholder="Board (CBSE / ICSE / State Board) *"
      className="rounded-lg border border-slate-300 p-3 dark:border-slate-700 dark:bg-slate-800" />

    <input type="text" required placeholder="Marks / Percentage *"
      className="rounded-lg border border-slate-300 p-3 dark:border-slate-700 dark:bg-slate-800" />

    <input type="number" required placeholder="Passing Year *"
      min="1950" max="2100"
      className="rounded-lg border border-slate-300 p-3 dark:border-slate-700 dark:bg-slate-800" />
  </div>
</section>

{/* 3. Class 12th or Diploma Details */}
<section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
  <h3 className="mb-6 text-lg font-bold text-slate-900 dark:text-white">
    3. Class 12th / Diploma Details
  </h3>

  <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
    Select Qualification *
  </label>

  <select required defaultValue=""
    className="mb-5 w-full rounded-lg border border-slate-300 p-3 dark:border-slate-700 dark:bg-slate-800 dark:text-white">
    <option value="" disabled>Select Qualification</option>
    <option value="12th">Class 12th</option>
    <option value="Diploma">Diploma</option>
  </select>

  <div className="grid gap-5 sm:grid-cols-2">
    <input type="text" required placeholder="School / College Name *"
      className="rounded-lg border border-slate-300 p-3 dark:border-slate-700 dark:bg-slate-800" />

    <input type="text" required placeholder="Board / University *"
      className="rounded-lg border border-slate-300 p-3 dark:border-slate-700 dark:bg-slate-800" />

    <input type="text" required placeholder="Marks / Percentage *"
      className="rounded-lg border border-slate-300 p-3 dark:border-slate-700 dark:bg-slate-800" />

    <input type="number" required placeholder="Passing Year *"
      min="1950" max="2100"
      className="rounded-lg border border-slate-300 p-3 dark:border-slate-700 dark:bg-slate-800" />
  </div>
</section>

{/* 4. Undergraduate Details */}
<section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
  <h3 className="mb-6 text-lg font-bold text-slate-900 dark:text-white">
    4. Undergraduate Details
  </h3>

  <div className="grid gap-5 sm:grid-cols-2">
    <input type="text" required placeholder="Degree Name (B.Tech, BCA, B.Sc) *"
      className="rounded-lg border border-slate-300 p-3 dark:border-slate-700 dark:bg-slate-800" />

    <input type="text" required placeholder="College Name *"
      className="rounded-lg border border-slate-300 p-3 dark:border-slate-700 dark:bg-slate-800" />

    <input type="text" required placeholder="University Name *"
      className="rounded-lg border border-slate-300 p-3 dark:border-slate-700 dark:bg-slate-800" />

    <input type="text" required placeholder="Marks / CGPA *"
      className="rounded-lg border border-slate-300 p-3 dark:border-slate-700 dark:bg-slate-800" />

    <input type="number" required placeholder="Passing Year *"
      min="1950" max="2100"
      className="rounded-lg border border-slate-300 p-3 dark:border-slate-700 dark:bg-slate-800" />
  </div>
</section>

{/* 5. Postgraduate Details (Optional) */}
<section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
  <h3 className="mb-2 text-lg font-bold text-slate-900 dark:text-white">
    5. Postgraduate Details (Optional)
  </h3>

  <p className="mb-6 text-sm text-slate-500 dark:text-slate-400">
    Fill this section only if you have completed or are pursuing postgraduate studies.
  </p>

  <div className="grid gap-5 sm:grid-cols-2">
    <input type="text" placeholder="Degree Name (M.Tech, MCA, MBA)"
      className="rounded-lg border border-slate-300 p-3 dark:border-slate-700 dark:bg-slate-800 dark:text-white" />

    <input type="text" placeholder="College Name"
      className="rounded-lg border border-slate-300 p-3 dark:border-slate-700 dark:bg-slate-800 dark:text-white" />

    <input type="text" placeholder="University Name"
      className="rounded-lg border border-slate-300 p-3 dark:border-slate-700 dark:bg-slate-800 dark:text-white" />

    <input type="text" placeholder="Marks / CGPA"
      className="rounded-lg border border-slate-300 p-3 dark:border-slate-700 dark:bg-slate-800 dark:text-white" />

    <input type="number" placeholder="Passing Year"
      min="1950" max="2100"
      className="rounded-lg border border-slate-300 p-3 dark:border-slate-700 dark:bg-slate-800 dark:text-white" />
  </div>
</section>

{/* 6. Work Experience Selection */}
<section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
  <h3 className="mb-5 text-lg font-bold text-slate-900 dark:text-white">
    6. Work Experience
  </h3>

  <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
    Select Your Experience Level *
  </label>

  <select
  name="experienceType"
  value={experienceType}
  onChange={(e) => setExperienceType(e.target.value)}
  className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500"
>
  <option value="Fresher">Fresher</option>
  <option value="Experienced">Experienced</option>
</select>

  <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
    If you are a fresher, you can skip previous work experience details.
  </p>
  {experienceType === "Experienced" && (
  <div className="mt-6 grid gap-5 sm:grid-cols-2">

    <input
      type="text"
      required
      placeholder="Previous Company Name *"
      className="rounded-lg border border-slate-300 p-3 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
    />

    <input
      type="text"
      required
      placeholder="Previous Job Designation / Role *"
      className="rounded-lg border border-slate-300 p-3 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
    />

    <input
      type="text"
      required
      placeholder="Total Experience (e.g. Min2 Years) *"
      className="rounded-lg border border-slate-300 p-3 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
    />

    <input
      type="text"
      required
      placeholder="Previous / Current Project Name *"
      className="rounded-lg border border-slate-300 p-3 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
    />

    <textarea
      required
      placeholder="Project Description / Responsibilities *"
      className="sm:col-span-2 w-full rounded-lg border border-slate-300 p-3 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
      rows="4"
    />

    <input
      type="text"
      required
      placeholder="Technologies / Tools Used *"
      className="rounded-lg border border-slate-300 p-3 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
    />

    <input
      type="text"
      placeholder="Notice Period (Optional)"
      className="rounded-lg border border-slate-300 p-3 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
    />

  </div>
)}
</section>
{/* 7. Additional Information */}
<section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">

  <h3 className="mb-2 text-lg font-bold text-slate-900 dark:text-white">
    7. Additional Information
  </h3>

  <p className="mb-6 text-sm text-slate-500 dark:text-slate-400">
    Share your skills, resume and professional links.
  </p>

  <div className="space-y-5">

    {/* Technical Skills */}
    <div>
      <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
        Technical Skills *
      </label>

      <textarea
        required
        rows="3"
        placeholder="Example: React, JavaScript, HTML, CSS, Python..."
        className="w-full rounded-lg border border-slate-300 p-3 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
      />
    </div>

    {/* Resume Upload */}
    <div>
      <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
        Upload Resume (PDF) *
      </label>

      <input
        type="file"
        accept=".pdf,application/pdf"
        required
        className="w-full rounded-lg border border-slate-300 p-3 text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white"
      />
    </div>

    {/* Resume URL */}
    <div>
      <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
        Resume URL (Optional)
      </label>

      <input
        type="url"
        placeholder="https://example.com/my-resume.pdf"
        className="w-full rounded-lg border border-slate-300 p-3 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
      />
    </div>

    {/* LinkedIn */}
    <div>
      <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
        LinkedIn Profile (Optional)
      </label>

      <input
        type="url"
        placeholder="https://linkedin.com/in/your-profile"
        className="w-full rounded-lg border border-slate-300 p-3 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
      />
    </div>

    {/* Portfolio / GitHub */}
    <div>
      <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
        Portfolio / GitHub URL (Optional)
      </label>

      <input
        type="url"
        placeholder="https://github.com/your-username"
        className="w-full rounded-lg border border-slate-300 p-3 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
      />
    </div>

  </div>
</section>
{/* Cover Letter */}
<div>
  <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
    Cover Letter (Optional)
  </label>

  <textarea
    rows="5"
    placeholder="Tell the recruiter why you are a good fit for this job..."
    className="w-full rounded-lg border border-slate-300 p-3 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
  />
</div>


            <div className="flex justify-between">
              <Link to={`/apply-job/${id}`}
                className="rounded-lg border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-700 dark:border-slate-700 dark:text-white">
                Back to Job Details
              </Link>

              <button type="submit"
                className="rounded-lg bg-blue-600 px-7 py-3 text-sm font-semibold text-white hover:bg-blue-700">
                Submit Application
              </button>
            </div>

          </form>
        </div>
      </main>

      <Footer />
    </>
  );
}

export default ApplicationForm;
