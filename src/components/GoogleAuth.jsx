import React from "react";
import { GoogleLogin } from "@react-oauth/google";

const API_URL = import.meta.env.VITE_API_URL || "";
const GoogleAuth = ({ setLoading, setError, onAuthSuccess }) => {
  const handleSuccess = async (credentialResponse) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${API_URL}/api/user/google`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          token: credentialResponse.credential,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.message || "Google login failed");
        setLoading(false);
        return;
      }

      onAuthSuccess(data.user, data.token);
      setLoading(false);
    } catch (error) {
      setError("Google Sign-In was interrupted.");
      setLoading(false);
    }
  };

  const handleError = () => {
    setError("Google login was closed or failed.");
  };
  return (
    <div className="flex justify-center mt-4">
      <GoogleLogin onSuccess={handleSuccess} onError={handleError} />
    </div>
  );
};

export default GoogleAuth;
