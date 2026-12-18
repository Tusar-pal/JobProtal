 //Register the new Application Form page route

import React from "react";
import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import ApplyJob from "./pages/ApplyJob";
import Application from "./pages/Application";
import ApplicationForm from "./pages/ApplicationForm";

function App() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/apply-job/:id" element={<ApplyJob />} />
        <Route path="/application-form/:id" element={<ApplicationForm />} />
        <Route path="/applications" element={<Application />} />
      </Routes>
    </div>
  );
}

export default App;