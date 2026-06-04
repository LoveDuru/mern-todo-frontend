import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";

const API_URL = import.meta.env.VITE_API_URL || "";

const SinglePage = () => {
  const [todo, setTodo] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isEditing, setEditing] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    completed: false,
  });

  const navigate = useNavigate();
  const { id } = useParams();
  const token = localStorage.getItem("token");

  useEffect(() => {
    console.log(id);

    const fetchtodo = async () => {
      try {
        setLoading(true);

        const res = await fetch(`${API_URL}/api/list/${id}`, {
          headers: {
            "Content-Type": "application/json",
            authorization: `Bearer ${token}`,
          },
        });
        const data = await res.json();
        console.log(data);
        if (!res.ok) {
          setError(data.message || "Failed to fetch todo");
          setLoading(false);
          return;
        }
        setTodo(data);
        setLoading(false);
        setError(null);
      } catch (error) {
        console.log(error);
        setLoading(false);
        setError(error.message || "something went wrong");
      }
    };
    fetchtodo();
  }, [id]);

  useEffect(() => {
    if (todo) {
      setFormData({
        title: todo.title,
        description: todo.description,
        completed: todo.completed,
      });
    }
  }, [todo]);
  // console.log(todo);

  const submitUpdate = async (e) => {
    e.preventDefault();
    console.log(token, formData);
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${API_URL}/api/list/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.message || "something went wrong");
        setLoading(false);
        navigate("/signin");
        return;
      }
      setLoading(false);
      setEditing(false);
      setTodo(data);
    } catch (error) {
      setError(error.message || "something went wrong");
      console.log(error);
      setLoading(false);
    }
  };
  const deleteTodo = async () => {
    if (!window.confirm("are you sure you want to delete this?")) return;
    setIsDeleting(true);
    setError(null);
    try {
      const res = await fetch(`${API_URL}/api/list/${id}`, {
        method: "DELETE",
        headers: {
          authorization: `Bearer ${token}`,
        },
      });
      const data = await res.json();

      if (res.status === 401) {
        localStorage.removeItem("token");
        navigate("/signin");
        setIsDeleting(false);
        return;
      }

      if (!res.ok) {
        setError(data.message || "something went wrong");
        console.log(data);
        setIsDeleting(false);

        return;
      }
      setIsDeleting(false);
      setError(null);
      navigate("/", { replace: true });
    } catch (error) {
      setError(error.message || "something went wrong");
      setIsDeleting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-6">
      <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-lg p-6 md:p-8">
        {loading && <p>Loading todo ...</p>}
        {!isEditing && !loading && todo && (
          <div>
            {error && <p className="text-red-500 mb-2">{error}</p>}
            <h2 className="text-lg capitalize font-semibold">{todo.title}</h2>
            <div>
              <p className="text-gray-600 capitalize mt-1 leading-relaxed">
                {todo.description}
              </p>
              <div className="flex gap-1  mt-5">
                <span className="text-gray-700 text-sm font-semibold">
                  Completed
                </span>
                <input
                  type="checkbox"
                  checked={todo.completed}
                  className="h-5 w-5"
                  readOnly
                />
              </div>

              <div className="mt-7 flex flex-col sm:flex-row gap-4 ">
                <button
                  className="bg-green-700 hover:bg-green-800 text-white px-5 py-3 rounded-xl w-full sm:w-auto transition cursor-pointer        "
                  type="button"
                  onClick={() => setEditing(true)}
                >
                  Edit
                </button>
                <button
                  className=" bg-red-600 hover:bg-red-700 disabled:opacity-50 text-white px-5 py-3 rounded-xl transition w-full sm:w-auto cursor-pointer "
                  type="button"
                  onClick={() => deleteTodo()}
                  disabled={isDeleting}
                >
                  Delete
                </button>
              </div>
              <button
                className="w-full cursor-pointer sm:w-auto border border-gray-300 hover:bg-gray-100 text-gray-700 font-semibold px-5 py-3 rounded-xl transition mt-4 flex items-center gap-1 
  "
                onClick={() => {
                  navigate(-1);
                }}
              >
                <FaArrowLeft /> Go Back
              </button>
            </div>
          </div>
        )}
        {!loading && todo && isEditing && (
          <form onSubmit={submitUpdate} className="space-y-4">
            {error && <p className="text-red-500 mb-2">{error}</p>}
            <input
              className=" w-full  border  border-gray-300  rounded-xl p-4 leading-relaxed outline-none focus:ring-2 focus:ring-green-700
            focus:border-green-700 "
              type="text"
              name="title"
              onChange={(e) =>
                setFormData({ ...formData, title: e.target.value })
              }
              value={formData.title}
            />
            <textarea
              rows="5"
              className="
            w-full
            border
            border-gray-300
            rounded-xl
            p-4
            leading-relaxed
            outline-none
            resize-none
            transition
            focus:ring-2
            focus:ring-green-700
            focus:border-green-700
          "
              name="description"
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
            />
            <div className="flex gap-3">
              <label
                htmlFor="completed"
                className="text-gray-700 text-sm font-medium"
              >
                Completed
              </label>
              <input
                className="
            w-5
            h-5
            accent-green-700
          "
                id="completed"
                type="checkbox"
                name="completed"
                checked={formData.completed}
                onChange={(e) =>
                  setFormData({ ...formData, completed: e.target.checked })
                }
              />
            </div>

            <div className=" flex gap-2 ">
              <button
                type="submit"
                disabled={loading}
                className="w-full sm:w-auto text-sm sm:text-base bg-green-700 hover:bg-green-800 text-white font-semibold px-6 py-4 rounded-xl transition cursor-pointer"
              >
                Save changes
              </button>
              <button
                type="button"
                className="w-full sm:w-auto border border-gray-300 cursor-pointer hover:bg-gray-100 text-sm sm:text-base text-gray-700 px-6 py-4 rounded-xl transition"
                onClick={() => {
                  setEditing(false);
                }}
              >
                Cancel
              </button>
            </div>
          </form>
        )}
        {!loading && !todo && error && <p> {error}</p>}
      </div>
    </div>
  );
};

export default SinglePage;
