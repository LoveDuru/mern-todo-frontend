import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const API_URL = import.meta.env.VITE_API_URL || "";

const Form = ({ setList }) => {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    completed: false,
  });

  const [loading, setLoading] = useState(false);
  const [listError, setListError] = useState(null);

  const navigate = useNavigate();

  const handleChange = (e) => {
    if (e.target.name === "completed") {
      setFormData({ ...formData, [e.target.name]: e.target.checked });
    } else {
      setFormData({ ...formData, [e.target.name]: e.target.value });
    }
  };

  const token = localStorage.getItem("token");

  const handleSubmit = async (e) => {
    console.log(formData, token);
    e.preventDefault();
    setLoading(true);
    setListError(null);

    try {
      const res = await fetch(`${API_URL}/api/list/createPost`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      console.log("fetching data");
      if (res.ok) {
        setList((prev) => [...prev, data]);
        setLoading(false);
        navigate("/", { replace: true });
        return;
      }
      setLoading(false);

      if (res.status === 401) {
        localStorage.removeItem("token");
        navigate("/signin");
        setLoading(false);
        setListError(null);
        return;
      }
    } catch (error) {
      console.log(error);
      setListError(error.message);
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-6 ">
      <div className=" max-w-5xl mx-auto bg-white rounded-2xl shadow-lg p-6 md:p-8">
        <h2 className="text-2xl m-3 font-bold text-gray-900"> Add New Todo</h2>
        <form className=" w-full" onSubmit={handleSubmit}>
          <div>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="title"
              className="outline-none w-full border border-gray-300 rounded-xl p-2 text-base focus:border-green-700 focus:ring-green-700 focus:ring mb-3"
              required
            />
            <textarea
              name="description"
              rows="5"
              value={formData.description}
              onChange={handleChange}
              placeholder="description"
              className="w-full border border-gray-300 rounded-xl p-4 text-base leading-relaxed mb-3 outline-none focus:ring focus:ring-green-700 focus:border-green-700 "
              required
            />
          </div>
          <div>
            <input
              type="checkbox"
              name="completed"
              onChange={handleChange}
              checked={formData.completed}
            />
            <span> completed</span>
          </div>

          <button
            className="w-full p-3 border border-slate-500 rounded-2xl cursor-pointer disabled:bg-gray-400 disabled:cursor-not-allowed disabled:opacity-60 bg-green-700 hover:bg-green-800 text-white font-semibold py-4 transition"
            type="submit"
            disabled={loading}
          >
            {loading ? "loading..." : "submit"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Form;
