const predefinedSkills = [
  "javascript",
  "react",
  "node",
  "mongodb",
  "express",
  "redux",
  "html",
  "css",
  "tailwind",
  "python",
  "java",
  "mysql",
  "php",
  "aws",
  "docker",
  "git"
];

const extractSkills = (text) => {
  const lowerText = text.toLowerCase();

  const foundSkills = predefinedSkills.filter(
    (skill) => lowerText.includes(skill)
  );

  return foundSkills;
};

export default extractSkills;