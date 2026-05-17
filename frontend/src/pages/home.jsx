import { useState } from "react";
import { Link } from "react-router-dom";

function Home() {

  const [formData, setFormData] = useState({
    name: "",
    department: "",
    complaint: "",
  });

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const response = await fetch(
        "http://localhost:5000/add-complaint",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      const data = await response.json();

      console.log(data);

      alert("Complaint Submitted Successfully 🚀");

      setFormData({
        name: "",
        department: "",
        complaint: "",
      });

    } catch (error) {

      console.log(error);

      alert("Server Error ❌");

    }

  };

  return (

    <div className="min-h-screen bg-black text-white">

      {/* Navbar */}

      <nav className="flex justify-between items-center px-10 py-6 border-b border-cyan-500/20">

        <h1 className="text-3xl font-bold text-cyan-400">
          Smart Campus 🚀
        </h1>

        <div className="flex gap-8 items-center text-gray-300">

          <Link to="/">Home</Link>

          <Link to="/dashboard">Dashboard</Link>

          <Link
            to="/login"
            className="bg-cyan-500 hover:bg-cyan-400 transition px-5 py-2 rounded-xl text-black font-bold"
          >
            Login
          </Link>

        </div>

      </nav>

      {/* Hero Section */}

      <div className="text-center py-24 px-6">

        <h1 className="text-7xl font-extrabold bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-500 bg-clip-text text-transparent mb-6">
          Future of Campus Management
        </h1>

        <p className="text-gray-400 text-xl max-w-3xl mx-auto leading-10">
          Smart Campus helps students raise complaints digitally
          and improves communication between students and administration.
        </p>

      </div>

      {/* Features */}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 px-10 mb-20">

        <div className="bg-zinc-900 border border-cyan-500/20 p-8 rounded-3xl hover:scale-105 transition">

          <h2 className="text-3xl font-bold text-cyan-400 mb-4">
            Fast Complaints ⚡
          </h2>

          <p className="text-gray-400">
            Students can submit issues instantly without paperwork.
          </p>

        </div>

        <div className="bg-zinc-900 border border-purple-500/20 p-8 rounded-3xl hover:scale-105 transition">

          <h2 className="text-3xl font-bold text-purple-400 mb-4">
            Digital Records 📁
          </h2>

          <p className="text-gray-400">
            All complaints are securely stored in MongoDB Atlas.
          </p>

        </div>

        <div className="bg-zinc-900 border border-green-500/20 p-8 rounded-3xl hover:scale-105 transition">

          <h2 className="text-3xl font-bold text-green-400 mb-4">
            Smart Management 🚀
          </h2>

          <p className="text-gray-400">
            Admins can easily manage and resolve complaints.
          </p>

        </div>

      </div>

      {/* Complaint Form */}

      <div className="flex justify-center px-6 pb-20">

        <div className="w-full max-w-2xl bg-zinc-900 border border-cyan-500 rounded-3xl p-10 shadow-2xl">

          <h2 className="text-5xl font-bold text-center text-cyan-400 mb-8">
            Raise Complaint
          </h2>

          <form
            onSubmit={handleSubmit}
            className="space-y-6"
          >

            <input
              type="text"
              name="name"
              placeholder="Enter Name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full p-4 rounded-xl bg-black border border-cyan-500 outline-none"
            />

            <input
              type="text"
              name="department"
              placeholder="Department"
              value={formData.department}
              onChange={handleChange}
              required
              className="w-full p-4 rounded-xl bg-black border border-cyan-500 outline-none"
            />

            <textarea
              name="complaint"
              placeholder="Write Complaint"
              rows="6"
              value={formData.complaint}
              onChange={handleChange}
              required
              className="w-full p-4 rounded-xl bg-black border border-cyan-500 outline-none"
            ></textarea>

            <button
              type="submit"
              className="w-full p-4 rounded-xl bg-cyan-500 hover:bg-cyan-400 transition font-bold text-black text-lg"
            >
              Submit Complaint 🚀
            </button>

          </form>

        </div>

      </div>

      {/* Footer */}

      <footer className="border-t border-cyan-500/20 mt-20 py-10 text-center">

        <h2 className="text-3xl font-bold text-cyan-400 mb-3">
          Smart Campus 🚀
        </h2>

        <p className="text-gray-400">
          Developed using MERN Stack • MongoDB • React • Node.js
        </p>

        <p className="text-gray-600 mt-4 text-sm">
          © 2026 Smart Campus Management System
        </p>

      </footer>

    </div>

  );

}

export default Home;
