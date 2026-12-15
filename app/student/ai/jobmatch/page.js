
"use client";

import React from "react";

const matchedJobs = [
  {
    id: 1,
    title: "Frontend Developer",
    company: "Tech Solutions Pvt. Ltd.",
    location: "Mumbai",
    jobType: "Full Time",
    salary: "₹4-6 LPA",
    skills: ["React", "JavaScript", "HTML", "CSS"],
    match: 92,
  },
  {
    id: 2,
    title: "React Developer Intern",
    company: "Digital Innovations",
    location: "Remote",
    jobType: "Internship",
    salary: "₹10,000/month",
    skills: ["React", "JavaScript", "Tailwind CSS"],
    match: 85,
  },
  {
    id: 3,
    title: "Full Stack Developer",
    company: "WebTech Solutions",
    location: "Pune",
    jobType: "Full Time",
    salary: "₹5-8 LPA",
    skills: ["React", "Node.js", "MongoDB", "Express"],
    match: 78,
  },
];

const JobMatch = () => {
  return (
    <div className="min-h-screen bg-gray-50 p-5 md:p-8">
      <div className="max-w-6xl mx-auto">

        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
            Jobs Matched For You
          </h1>
          <p className="text-gray-500 mt-2">
            Explore job opportunities based on your profile.
          </p>
        </div>

        {/* Job Count */}
        <div className="mb-6">
          <p className="text-sm text-gray-600">
            <span className="font-semibold text-gray-800">
              {matchedJobs.length} jobs
            </span>{" "}
            found matching your profile
          </p>
        </div>

        {/* Matched Jobs */}
        <div className="space-y-5">
          {matchedJobs.map((job) => (
            <div
              key={job.id}
              className="bg-white border border-gray-200 rounded-xl p-5 md:p-6 shadow-sm hover:shadow-md transition"
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">

                {/* Job Details */}
                <div>
                  <h2 className="text-xl font-semibold text-gray-800">
                    {job.title}
                  </h2>

                  <p className="text-gray-500 mt-1">
                    {job.company}
                  </p>

                  <div className="flex flex-wrap gap-4 mt-4 text-sm text-gray-500">
                    <span>{job.location}</span>
                    <span>{job.jobType}</span>
                    <span>{job.salary}</span>
                  </div>
                </div>

                {/* Match Percentage */}
                <div className="md:text-right">
                  <p className="text-2xl font-bold text-green-600">
                    {job.match}%
                  </p>
                  <p className="text-sm text-gray-500">
                    Profile Match
                  </p>
                </div>
              </div>

              {/* Skills */}
              <div className="mt-6">
                <p className="text-sm font-medium text-gray-700 mb-3">
                  Required Skills
                </p>

                <div className="flex flex-wrap gap-2">
                  {job.skills.map((skill) => (
                    <span
                      key={skill}
                      className="bg-green-50 text-green-700 text-sm px-3 py-1.5 rounded-md"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action */}
              <div className="flex justify-end mt-6 pt-4 border-t border-gray-100">
                <button
                  type="button"
                  className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-lg text-sm font-medium transition"
                >
                  View Job
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default JobMatch;
