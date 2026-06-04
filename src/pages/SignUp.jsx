import { useState, useRef } from "react";
import React from "react";
import photo from "../assets/profile.jpg";
import { useNavigate } from "react-router-dom";

const API_URL = import.meta.env.VITE_API_URL || "";

const SignUp = () => {
  const [formData, setformData] = useState({
    name: "",
    password: "",
    confirmPassword: "",
    email: "",
    image: "",
  });
  const [loading, setLoading] = useState(false);
  const fileRef = useRef(null);
  const navigate = useNavigate();

  const handleChange = (e) => {
    if (e.target.name === "image") {
      setformData({ ...formData, [e.target.name]: e.target.files[0] });
    } else {
      setformData({ ...formData, [e.target.name]: e.target.value });
    }
  };

  const submitForm = async (e) => {
    e.preventDefault();

    setLoading(true);
    const data = new FormData();
    data.append("name", formData.name);
    data.append("email", formData.email);
    data.append("password", formData.password);
    data.append("confirmPassword", formData.confirmPassword);
    if (formData.image) {
      data.append("image", formData.image);
    }

    try {
      const res = await fetch(`${API_URL}/api/user`, {
        method: "POST",
        body: data,
      });

      const result = await res.json();
      console.log(result);
      if (res.ok) {
        setformData({
          name: "",
          email: "",
          password: "",
          confirmPassword: "",
          image: "",
        });
        navigate("/signin");
        setLoading(false);
      } else {
        alert(result.message);
        setLoading(false);
      }
    } catch (error) {
      alert("failed to signup");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="w-full max-w-lg rounded-2xl shadow-lg p-6 md:p-8">
        <h2 className="text-2xl mb-6 text-center font-bold md:text-3xl ">
          Sign Up
        </h2>
        <form
          autoComplete="off"
          className="mb-4  space-y-4"
          onSubmit={submitForm}
        >
          <input
            type="text"
            placeholder="name"
            name="name"
            required
            value={formData.name}
            onChange={handleChange}
            className="w-full p-3 border border-gray-300   rounded-lg autofill:shadow-[inset_0_0_0_1000px_white]"
          />
          <input
            type="email"
            placeholder="email"
            name="email"
            autoComplete="email"
            required
            value={formData.email}
            onChange={handleChange}
            className="w-full p-3 border border-gray-300  rounded-lg autofill:shadow-[inset_0_0_0_1000px_white]"
          />
          <input
            type="password"
            placeholder="password"
            name="password"
            required
            value={formData.password}
            onChange={handleChange}
            className="w-full p-3 border  border-gray-300  rounded-lg autofill:shadow-[inset_0_0_0_1000px_white]"
          />
          <input
            type="password"
            placeholder="password"
            name="confirmPassword"
            required
            value={formData.confirmPassword}
            onChange={handleChange}
            className="w-full p-3 border  border-gray-300  outline-none rounded-lg autofill:shadow-[inset_0_0_0_1000px_white]"
          />
          <input
            type="file"
            name="image"
            ref={fileRef}
            id="file-input"
            hidden
            onChange={handleChange}
          />
          <img
            src={formData.image ? URL.createObjectURL(formData.image) : photo}
            onClick={() => fileRef.current.click()}
            alt=""
            className="h-24 w-24 rounded-full object-cover cursor-pointer"
          />
          <button
            disabled={loading}
            className="w-full cursor-pointer  disabled:opacity-50 disabled:cursor-not-allowed bg-blue-500 text-lg  py-3 text-white rounded-2xl"
          >
            {loading ? "loading" : "sign up"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default SignUp;
