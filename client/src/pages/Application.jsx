
import React from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const Application = () => {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <Navbar />

      <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
          My Applications
        </h1>

        <p className="mt-2 text-slate-600 dark:text-slate-400">
          Track and manage your job applications.
        </p>

        <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-10 text-center dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-xl font-semibold text-slate-800 dark:text-white">
            No Applications Yet
          </h2>

          <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">
            You haven't applied for any jobs yet.
            Explore available jobs and start your career journey!
          </p>

          <a
            href="/"
            className="mt-6 inline-block rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-700"
          >
            Explore Jobs
          </a>
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default Application
