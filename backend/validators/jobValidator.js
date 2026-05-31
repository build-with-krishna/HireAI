export const validateJob = (req, res, next) => {
  const {
    title,
    company,
    location,
    salary,
    experience,
    description
  } = req.body;

  if (
    !title ||
    !company ||
    !location ||
    !salary ||
    !experience ||
    !description
  ) {
    return res.status(400).json({
      message: "All fields are required"
    });
  }

  next();
};