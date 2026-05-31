import { Navigate } from "react-router-dom";

const RecruiterRoute = ({ children }) => {
  const user = JSON.parse(
    localStorage.getItem("userInfo")
  );

  if (!user) {
    return <Navigate to="/login" />;
  }

  if (user.role !== "recruiter") {
    return <Navigate to="/dashboard" />;
  }

  return children;
};

export default RecruiterRoute;