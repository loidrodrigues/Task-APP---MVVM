import { Spinner } from "@/components/ui/spinner";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function LoginPage() {
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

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
        navigate("/dashboard");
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

  return (
    <div className="w-full h-full flex flex-col items-center mt-32 justify-center">
      <h1 className="text-3xl font-bold mb-4">Login Page</h1>
      <p className="text-gray-600 mb-8">
        Please enter your credentials to log in.
      </p>
      <form className="w-full max-w-sm">
        <div className="mb-4">
          <label
            className="block text-gray-700 text-sm font-bold mb-2"
            htmlFor="username"
          >
            Username
          </label>
          <input
            onChange={(e) => setUserName(e.target.value)}
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            id="username"
            type="text"
            placeholder="Username"
          />
        </div>
        <div className="mb-6">
          <label
            className="block text-gray-700 text-sm font-bold mb-2"
            htmlFor="password"
          >
            Password
          </label>
          <input
            onChange={(e) => setPassword(e.target.value)}
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 mb-1 leading-tight focus:outline-none focus:shadow-outline"
            id="password"
            type="password"
            placeholder="*********"
          />
        </div>
        {error && <p className="text-red-500 text-xs italic mb-4">{error}</p>}
        <div className="flex items-center justify-between">
          <button
            onClick={handleLogin}
            disabled={loading}
            className="bg-green-500 w-full hover:bg-green-600 text-white cursor-pointer py-2 px-4 rounded focus:outline-none focus:shadow-outline"
            type="button"
          >
            {loading ? (
              <div className="flex items-center justify-center">
                <Spinner />
              </div>
            ) : (
              "Login"
            )}
          </button>
        </div>
        <a className="inline-block mt-4 align-baseline text-sm" href="#">
          Create an account
        </a>
      </form>
    </div>
  );
}
