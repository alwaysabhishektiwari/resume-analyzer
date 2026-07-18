const pdf = require("pdf-parse");
const { extractSkills } = require("../utils/skillExtractor");

const uploadResume = async (req, res) => {
  try {
    if (!req.files || !req.files.resume) {
      return res.status(400).json({
        success: false,
        message: "Resume not uploaded",
      });
    }

    const file = req.files.resume;

    const pdfData = await pdf(file.data);

    const resumeText = pdfData.text;

    const jobDescription = req.body.jobDescription || "";

    const resumeSkills = await extractSkills(resumeText);

    const jdSkills = await extractSkills(jobDescription);

    const matchedSkills = resumeSkills.filter((skill) =>
      jdSkills.some(
        (jdSkill) => jdSkill.toLowerCase() === skill.toLowerCase()
      )
    );

    const missingSkills = jdSkills.filter(
      (skill) =>
        !resumeSkills.some(
          (resumeSkill) =>
            resumeSkill.toLowerCase() === skill.toLowerCase()
        )
    );

    const matchPercentage =
      jdSkills.length === 0
        ? 0
        : Math.round((matchedSkills.length / jdSkills.length) * 100);

    let verdict = "Not Yet";

    if (matchPercentage >= 80) {
      verdict = "Qualified";
    } else if (matchPercentage >= 50) {
      verdict = "Almost There";
    }

    const reasons = [
      `Matched ${matchedSkills.length} out of ${jdSkills.length} required skills.`,
      missingSkills.length
        ? `Missing skills: ${missingSkills.join(", ")}`
        : "No major skills are missing.",
      `Overall match score is ${matchPercentage}%.`,
    ];

    return res.json({
      success: true,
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
    console.error(err);

    return res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

module.exports = {
  uploadResume,
};