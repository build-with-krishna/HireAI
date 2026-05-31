import { Navigate } from "react-router-dom";

const CandidateRoute = ({ children }) => {
  const user = JSON.parse(
    localStorage.getItem("userInfo")
  );

  if (!user) {
    return <Navigate to="/login" />;
  }

  if (user.role !== "candidate") {
    return <Navigate to="/dashboard" />;
  }

  return children;
};

export default CandidateRoute;