import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import GoogleAuth from "../components/GoogleAuth";

const API_URL = import.meta.env.VITE_API_URL || "";

const SignIn = ({ setUser }) => {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const submitForm = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/api/user/signin`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });
      const result = await res.json();
      console.log(result);

      if (!res.ok) {
        setError(result.message);

        setLoading(false);

        return;
      }
      setUser(result.user);

      setLoading(false);
      setError(null);
      localStorage.setItem("token", result.token);
      localStorage.setItem("user", JSON.stringify(result.user));

      navigate("/", { replace: true });
    } catch (error) {
      setError(error.message);

      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="w-full max-w-lg rounded-2xl shadow-lg p-6 md:p-8">
        <h2 className="text-2xl mb-6 text-center font-bold md:text-3xl ">
          Sign in
        </h2>
        <form
          autoComplete="off"
          className="mb-4  space-y-4"
          onSubmit={submitForm}
        >
          <input
            type="email"
            placeholder="email"
            name="email"
            required
            value={formData.email}
            onChange={handleChange}
            className="w-full p-3  border border-gray-300 rounded-lg autofill:shadow-[inset_0_0_0_1000px_white]"
          />
          <input
            type="password"
            placeholder="password"
            name="password"
            required
            value={formData.password}
            onChange={handleChange}
            className="w-full p-3  border border-gray-300 rounded-lg autofill:shadow-[inset_0_0_0_1000px_white]"
          />

          <button
            disabled={loading}
            className=" w-full  bg-blue-500 text-lg  py-3 outline-none text-white rounded-2xl cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 "
          >
            {loading ? "loading" : "sign in"}
          </button>
        </form>
        <GoogleAuth
          setLoading={setLoading}
          setError={setError}
          onAuthSuccess={(user, token) => {
            setUser(user);
            localStorage.setItem("token", token);
            localStorage.setItem("user", JSON.stringify(user));
            navigate("/");
          }}
        />
        {error && <p className="text-red-500 capitalize">{error}!</p>}
      </div>
    </div>
  );
};

export default SignIn;
