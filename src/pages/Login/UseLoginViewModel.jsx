import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function UseLoginViewModel() {
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const Navigate = useNavigate();
  const handleLogin = async () => {
    setLoading(true);
    setError(null);
    try {
      if (!userName || !password) {
        setError("Please enter both username and password.");
        return;
      }

      await new Promise((resolve) => setTimeout(resolve, 2000));
      if (userName === "admin" && password === "123456") {
        Navigate("/dashboard");
      } else {
        setError("Invalid username or password.");
      }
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
    setError,
    loading,
    setLoading,
    handleLogin,
  };
}
