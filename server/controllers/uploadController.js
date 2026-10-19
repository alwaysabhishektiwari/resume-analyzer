
const pdf = require("pdf-parse");
const { extractSkills } = require("../utils/skillExtractor");
const { pool } = require("../db");

const uploadResume = async (req, res) => {
  try {
    // 1. Validate resume upload
    if (!req.files || !req.files.resume) {
      return res.status(400).json({
        success: false,
        message: "Resume not uploaded",
      });
    }

    const file = req.files.resume;

    // 2. Extract text from PDF
    const pdfData = await pdf(file.data);
    const resumeText = pdfData.text;

    if (!resumeText || !resumeText.trim()) {
      return res.status(400).json({
        success: false,
        message: "Could not extract text from the uploaded PDF",
      });
    }

    // 3. Get job description and title
    const jobDescription = req.body.jobDescription || "";
    const jobTitle = req.body.jobTitle || "Untitled role";

    if (!jobDescription.trim()) {
      return res.status(400).json({
        success: false,
        message: "Job description is required",
      });
    }

    // 4. Extract skills
    const resumeSkills = await extractSkills(resumeText);
    const jdSkills = await extractSkills(jobDescription);

    // 5. Find matched skills
    const matchedSkills = resumeSkills.filter((skill) =>
      jdSkills.some(
        (jdSkill) =>
          jdSkill.toLowerCase() === skill.toLowerCase()
      )
    );

    // 6. Find missing skills
    const missingSkills = jdSkills.filter(
      (skill) =>
        !resumeSkills.some(
          (resumeSkill) =>
            resumeSkill.toLowerCase() === skill.toLowerCase()
        )
    );

    // 7. Calculate match percentage
    const matchPercentage =
      jdSkills.length === 0
        ? 0
        : Math.round(
            (matchedSkills.length / jdSkills.length) * 100
          );

    // 8. Determine verdict
    let verdict = "Not Yet";

    if (matchPercentage >= 80) {
      verdict = "Qualified";
    } else if (matchPercentage >= 50) {
      verdict = "Almost There";
    }

    // 9. Save to the existing screening_results table
    const query = `
      INSERT INTO public.screening_results (
        job_title,
        matched_skills,
        missing_skills,
        match_percentage,
        verdict
      )
      VALUES ($1, $2::jsonb, $3::jsonb, $4, $5)
      RETURNING id, created_at
    `;

    const values = [
      jobTitle,
      JSON.stringify(matchedSkills),
      JSON.stringify(missingSkills),
      matchPercentage,
      verdict,
    ];

    const result = await pool.query(query, values);
    const savedScreening = result.rows[0];

    // 10. Return results
    const reasons = [
      `Matched ${matchedSkills.length} out of ${jdSkills.length} required skills.`,
      missingSkills.length
        ? `Missing skills: ${missingSkills.join(", ")}`
        : "No major skills are missing.",
      `Overall match score is ${matchPercentage}%.`,
    ];

    return res.status(200).json({
      success: true,
      message: "Resume screened and saved successfully",
      screeningId: savedScreening.id,
      createdAt: savedScreening.created_at,
      resumeText,
      resumeSkills,
      jdSkills,
      matchedSkills,
      missingSkills,
      matchPercentage,
      verdict,
      reasons,
    });
  } catch (err) {
    console.error("Resume screening error:", err.message);

    return res.status(500).json({
      success: false,
      message: "Resume screening failed",
    });
  }
};

module.exports = {
  uploadResume,
};
