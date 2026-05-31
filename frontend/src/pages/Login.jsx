import { useState } from "react";

import { useDispatch, useSelector } from "react-redux";

import { login } from "../features/auth/authSlice";

import { useNavigate, Link } from "react-router-dom";

const Login = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const dispatch = useDispatch();

  const navigate = useNavigate();

  const { loading, error } = useSelector(
    (state) => state.auth
  );

  const submitHandler = async (e) => {
    e.preventDefault();

    const result = await dispatch(login(formData));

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
          Login
        </h2>

        {error && (
          <p className="text-red-500 mb-4">{error}</p>
        )}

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

        <button className="bg-blue-600 text-white w-full py-3 rounded">
          {loading ? "Loading..." : "Login"}
        </button>

        <p className="mt-4 text-center">
          Don't have account?
          <Link
            to="/register"
            className="text-blue-600 ml-2"
          >
            Register
          </Link>
        </p>
      </form>
    </div>
  );
};

export default Login;