import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {

    e.preventDefault();

    if (
      email === "admin@smartcampus.com" &&
      password === "admin123"
    ) {

      alert("Login Successful 🚀");

      navigate("/dashboard");

    } else {

      alert("Invalid Credentials ❌");

    }

  };

  return (

    <div className="min-h-screen bg-black text-white flex items-center justify-center px-6">

      <div className="w-full max-w-md bg-zinc-900 border border-cyan-500 rounded-3xl p-10 shadow-2xl">

        <h1 className="text-5xl font-bold text-center text-cyan-400 mb-4">
          Admin Login 🔐
        </h1>

        <p className="text-center text-gray-400 mb-10">
          Smart Campus Management System
        </p>

        <form
          onSubmit={handleLogin}
          className="space-y-6"
        >

          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full p-4 rounded-xl bg-black border border-cyan-500 outline-none"
          />

          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-full p-4 rounded-xl bg-black border border-cyan-500 outline-none"
          />

          <button
            type="submit"
            className="w-full p-4 rounded-xl bg-cyan-500 hover:bg-cyan-400 transition font-bold text-black text-lg"
          >
            Login 🚀
          </button>

        </form>

        <div className="mt-8 text-gray-500 text-sm text-center">

          Demo Credentials:

          <br />

          admin@smartcampus.com

          <br />

          admin123

        </div>

      </div>

    </div>

  );

}

export default Login;