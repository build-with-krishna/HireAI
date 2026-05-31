export const validateApplication = (
  req,
  res,
  next
) => {
  const { coverLetter, resumeUrl } = req.body;

  if (!coverLetter || !resumeUrl) {
    return res.status(400).json({
      message: "All fields are required"
    });
  }

  next();
};