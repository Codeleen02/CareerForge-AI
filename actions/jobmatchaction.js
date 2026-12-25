
"use server";

import connectDb from "@/db/connectDb";
import Job from "@/models/Job";
import User from "@/models/User";

export const FetchMatchedJob = async (userId) => {
  try {
    await connectDb();

    if (!userId) {
      return {
        error: "User is not authenticated",
      };
    }

    const userDetails = await User.findById(userId).lean();

    if (!userDetails) {
      return {
        error: "User not found",
      };
    }

    const userSkills = (userDetails.skills || []).map(skill =>
      skill.toLowerCase().trim()
    );

    const jobDetails = await Job.find({
      isActive: true,
      applicationDeadline: { $gt: new Date() },
    })
      .sort({ createdAt: -1 })
      .lean();

    const matchedJobs = jobDetails
      .map((job) => {
        const requiredSkills = (job.skills || []).map(skill =>
          skill.toLowerCase().trim()
        );

        const matchingSkills = requiredSkills.filter(skill =>
          userSkills.includes(skill)
        );

        const matchPercentage =
          requiredSkills.length > 0
            ? Math.round(
                (matchingSkills.length / requiredSkills.length) * 100
              )
            : 0;

        return {
          ...job,
          matchingSkills,
          matchPercentage,
        };
      })

      // 6. Keep jobs with at least one matching skill
      .filter(job => job.matchPercentage > 0)

      // 7. Sort by highest match percentage
      .sort((a, b) => b.matchPercentage - a.matchPercentage);

    // 8. Return matched jobs
    return {
      success: true,
      matchedJobs: JSON.parse(JSON.stringify(matchedJobs)),
    };

  } catch (error) {
    console.error("Error fetching matched jobs:", error);

    return {
      error: "Failed to fetch matched jobs",
    };
  }
};
