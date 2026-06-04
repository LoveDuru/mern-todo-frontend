import React, { useEffect, useState } from "react";
import Home from "./Home";
import Form from "../components/Form";

const indexPage = () => {
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [listError, setListError] = useState(null);

  const token = localStorage.getItem("token");

  const handleSubmit = async (formData, e) => {
    e.preventDefault();

    setLoading(true);
    const res = await fetch("/api/list/createPost", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });
    const data = await res.json();
    if (res.ok) {
      setList((prev) => [...prev, data]);
      setLoading(false);
    }
    setLoading(false);
    console.log(data);
  };

  useEffect(() => {
    const fetchList = async () => {
      try {
        const res = await fetch("/api/list", {
          method: "GET",
          authorization: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        });
        const data = await res.json();
        if (!res.ok) {
          setListError(data);
        } else {
          setList(data);
        }
      } catch (error) {
        console.log(error);
      }
    };
    fetchList();
  }, []);

  return (
    <div className="max-w-4xl flex gap-4 mx-auto">
      <Form handleSubmit={handleSubmit} loading={loading} />
      <Home list={list} />
    </div>
  );
};

export default indexPage;
