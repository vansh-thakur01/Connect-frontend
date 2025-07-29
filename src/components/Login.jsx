import { useState } from "react";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { addUser } from "../store/slices/userSlice";
import { useNavigate } from "react-router-dom";
import { BASE_URL } from "../constants";

const Login = () => {
  const [email, setEmail] = useState("maharana@gmail.com");
  const [password, setPassword] = useState("Test@12345");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [error,setError] = useState(null);

  const data = useSelector(store=>store.user);
  if(data) navigate("/feed");
  const handleLogin = async (e) => {
    try{
        e.preventDefault();
        setError(null);
        const loggedInUser = await axios.post(
          `${BASE_URL}/login`,
          { email, password },
          { withCredentials: true }
        );
        navigate("/feed")
        dispatch(addUser(loggedInUser.data))
    }
    catch(err){
      
      setError(err?.response?.data?.message);
      console.log("Error: " + err.message)
    }
  };



  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form
        onSubmit={handleLogin}
        className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-sm"
      >
        <h2 className="text-2xl font-bold mb-7 text-center text-gray-800">
          {data ? "yes" : "Login to Your Account"}
        </h2>

        <div className="mb-4">
          <label className="block text-gray-900 mb-1" htmlFor="email">
            Email
          </label>
          <input
            id="email"
            type="email"
            className="w-full text-gray-800 px-4 py-2 border border-gray-500  rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="mb-6">
          <label className="block text-gray-900 mb-1" htmlFor="password">
            Password
          </label>
          <input
            id="password"
            type="password"
            className="w-full px-4 text-gray-800 border-gray-500 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <div className="relative">
          {error && <p className="text-red-500 text-[14px] absolute bottom-0">{error}</p> }
        </div>
        <button
          type="submit"
          className="w-full mt-2 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Login
        </button>

        <p className="text-center text-sm text-gray-500 mt-4">
          Don’t have an account?{" "}
          <a href="/signup" className="text-blue-500 hover:underline">
            Sign up
          </a>
        </p>
      </form>
    </div>
  );
};

export default Login;
