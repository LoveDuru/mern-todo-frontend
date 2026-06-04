import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const API_URL = import.meta.env.VITE_API_URL || "";

const Home = ({ list, setList }) => {
  const [listError, setListError] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    console.log(list);

    const fetchList = async () => {
      if (list.length === 0) {
        setLoading(true);
      }
      try {
        const res = await fetch(`${API_URL}/api/list`, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            authorization: `Bearer ${token}`,
          },
        });

        const data = await res.json();

        if (!res.ok) {
          setListError(data);
          setLoading(false);
        } else {
          setList(data);
          setLoading(false);
        }
      } catch (error) {
        setLoading(false);
      }
    };
    fetchList();
  }, []);

  if (loading) {
    return (
      <div className="min-h-[50vh] flex flex-col items-center justify-center gap-3 p-6 text-center">
        {/* Premium Circular Spinner with Brand Accent */}
        <div className="relative w-12 h-12">
          <div className="w-12 h-12 border-4 border-green-100 rounded-full"></div>
          <div className="absolute top-0 left-0 w-12 h-12 border-4 border-t-green-700 border-r-transparent border-b-transparent border-l-transparent rounded-full animate-spin"></div>
        </div>

        {/* Supporting Text Context */}
        <div>
          <h2 className="text-lg font-semibold text-green-950 tracking-tight">
            Loading your todos...
          </h2>
          <p className="text-xs text-gray-400 mt-0.5">
            Fetching your task checklist from the server
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <div className="max-w-5xl mx-auto space-y-4 relative">
        <div className="border-b border-gray-100 pb-3 m-6">
          <h1 className="text-2xl md:text-4xl font-extrabold text-black tracking-tight">
            My Todos
          </h1>
        </div>

        {list.length > 0 ? (
          <div className="grid gap-4">
            {list.map((item, i) => {
              const { title, description, completed, _id } = item;
              return (
                <Link
                  to={`/list/${_id}`}
                  key={_id}
                  className=" block bg-white rounded-2xl shadow-md transition p-4 hover:shadow-lg "
                >
                  <h2 className="sm:text-lg text-base  capitalize text-gray-900 font-semibold">
                    {title}
                  </h2>
                  <div className="flex justify-between gap-5 ">
                    <p className="text-gray-600 text-sm sm:text-base capitalize mt-1 leading-relaxed">
                      {description}
                    </p>

                    <div className="flex items-center gap-2 ">
                      <span className="text-sm text-gray-900">completed</span>{" "}
                      <input
                        type="checkbox"
                        checked={completed}
                        readOnly
                        className=" self-center   w-5 h-5 accent-green-700"
                      />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-10 text-gray-500 flex flex-col items-center gap-2">
            <p className="font-medium text-lg">No todos yet!</p>
            <p className="text-sm">
              Click the button below to add your first task.
            </p>
          </div>
        )}
      </div>
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
        <Link
          to="form"
          className="bg-green-600 hover:bg-green-800 text-white  shadow-lg flex items-center justify-center transition-all transform hover:scale-110 
          rounded-xl cursor-pointer"
        >
          <h2 className="text-sm font-bold p-4 ">Add todo</h2>
        </Link>
      </div>
    </div>
  );
};

export default Home;
