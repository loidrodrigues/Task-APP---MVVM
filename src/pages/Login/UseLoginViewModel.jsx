import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginRequest } from "./loginService";

export default function useLoginViewModel() {
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const handleLogin = async () => {
    setLoading(true);
    setError("");
    try {
      if (!userName || !password) {
        setError("Please enter both username and password.");
        return;
      }
      await loginRequest({ userName, password });
      navigate("/dashboard");
    } catch (error) {
      console.log(error);
      setError("Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return {
    userName,
    setUserName,
    password,
    setPassword,
    error,
    loading,
    handleLogin,
  };
}
