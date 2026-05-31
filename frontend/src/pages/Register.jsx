import { useState } from "react";

import { useDispatch, useSelector } from "react-redux";

import { register } from "../features/auth/authSlice";

import { useNavigate, Link } from "react-router-dom";

const Register = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "candidate"
  });

  const dispatch = useDispatch();

  const navigate = useNavigate();

  const { loading, error } = useSelector(
    (state) => state.auth
  );

  const submitHandler = async (e) => {
    e.preventDefault();

    const result = await dispatch(register(formData));

    if (result.payload?.token) {
      navigate("/dashboard");
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center">
      <form
        onSubmit={submitHandler}
        className="bg-white p-8 rounded shadow-md w-[400px]"
      >
        <h2 className="text-3xl font-bold mb-6 text-center">
          Register
        </h2>

        {error && (
          <p className="text-red-500 mb-4">{error}</p>
        )}

        <input
          type="text"
          placeholder="Name"
          className="w-full border p-3 mb-4 rounded"
          onChange={(e) =>
            setFormData({
              ...formData,
              name: e.target.value
            })
          }
        />

        <input
          type="email"
          placeholder="Email"
          className="w-full border p-3 mb-4 rounded"
          onChange={(e) =>
            setFormData({
              ...formData,
              email: e.target.value
            })
          }
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full border p-3 mb-4 rounded"
          onChange={(e) =>
            setFormData({
              ...formData,
              password: e.target.value
            })
          }
        />

        <select
          className="w-full border p-3 mb-4 rounded"
          onChange={(e) =>
            setFormData({
              ...formData,
              role: e.target.value
            })
          }
        >
          <option value="candidate">Candidate</option>

          <option value="recruiter">Recruiter</option>
        </select>

        <button className="bg-blue-600 text-white w-full py-3 rounded">
          {loading ? "Loading..." : "Register"}
        </button>

        <p className="mt-4 text-center">
          Already have account?
          <Link to="/login" className="text-blue-600 ml-2">
            Login
          </Link>
        </p>
      </form>
    </div>
  );
};

export default Register;