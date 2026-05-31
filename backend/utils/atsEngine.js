const calculateATS = (
  resumeSkills,
  requiredSkills
) => {
  const matchedSkills = requiredSkills.filter(
    (skill) =>
      resumeSkills.includes(skill.toLowerCase())
  );

  const missingSkills = requiredSkills.filter(
    (skill) =>
      !resumeSkills.includes(skill.toLowerCase())
  );

  const score = Math.round(
    (matchedSkills.length / requiredSkills.length) *
      100
  );

  return {
    score,
    matchedSkills,
    missingSkills
  };
};

export default calculateATS;