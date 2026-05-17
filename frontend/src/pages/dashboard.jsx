import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";

function Dashboard() {

  const [complaints, setComplaints] = useState([]);

  useEffect(() => {

    fetchComplaints();

  }, []);

  const fetchComplaints = async () => {

    try {

      const response = await fetch(
        "http://localhost:5000/complaints"
      );

      const data = await response.json();

      setComplaints(data);

    } catch (error) {

      console.log(error);

    }

  };

  return (

    <div className="flex bg-black text-white min-h-screen">

      <Sidebar />

      <div className="flex-1 p-10">

        {/* Heading */}
        <div className="flex justify-between items-center mb-12">

          <div>

            <h1 className="text-6xl font-bold text-cyan-400">
              Admin Dashboard 🚀
            </h1>

            <p className="text-gray-400 mt-3 text-lg">
              Monitor and manage campus complaints efficiently.
            </p>

          </div>

          <button className="bg-cyan-500 hover:bg-cyan-400 transition px-6 py-3 rounded-2xl font-bold text-black">
            Generate Report 📄
          </button>

        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-14">

          <div className="bg-zinc-900 p-8 rounded-3xl border border-cyan-500 hover:scale-105 transition">

            <h2 className="text-5xl font-bold text-cyan-400">
              {complaints.length}
            </h2>

            <p className="text-gray-400 mt-3">
              Total Complaints
            </p>

          </div>

          <div className="bg-zinc-900 p-8 rounded-3xl border border-purple-500 hover:scale-105 transition">

            <h2 className="text-5xl font-bold text-purple-400">
              80%
            </h2>

            <p className="text-gray-400 mt-3">
              Resolution Rate
            </p>

          </div>

          <div className="bg-zinc-900 p-8 rounded-3xl border border-green-500 hover:scale-105 transition">

            <h2 className="text-5xl font-bold text-green-400">
              120+
            </h2>

            <p className="text-gray-400 mt-3">
              Students Helped
            </p>

          </div>

          <div className="bg-zinc-900 p-8 rounded-3xl border border-yellow-500 hover:scale-105 transition">

            <h2 className="text-5xl font-bold text-yellow-400">
              24/7
            </h2>

            <p className="text-gray-400 mt-3">
              Monitoring
            </p>

          </div>

        </div>

        {/* Recent Activity */}
        <div className="bg-zinc-900 border border-cyan-500/20 rounded-3xl p-8 mb-12">

          <h2 className="text-4xl font-bold text-cyan-400 mb-8">
            Recent Activity ⚡
          </h2>

          <div className="space-y-5">

            <div className="bg-black p-5 rounded-2xl border border-cyan-500/20">
              New complaint submitted from ECE department.
            </div>

            <div className="bg-black p-5 rounded-2xl border border-purple-500/20">
              Admin updated complaint status.
            </div>

            <div className="bg-black p-5 rounded-2xl border border-green-500/20">
              Analytics generated successfully.
            </div>

          </div>

        </div>

        {/* Complaint Cards */}
        <div>

          <h2 className="text-5xl font-bold text-cyan-400 mb-10">
            Recent Complaints 📝
          </h2>

          <div className="space-y-6">

            {complaints.map((item, index) => (

              <div
                key={index}
                className="bg-zinc-900 border border-cyan-500/20 p-8 rounded-3xl hover:border-cyan-400 transition"
              >

                <div className="flex justify-between items-center">

                  <div>

                    <h2 className="text-3xl font-bold text-cyan-400">
                      {item.name}
                    </h2>

                    <p className="text-purple-400 mt-2">
                      {item.department}
                    </p>

                  </div>

                  <span className="bg-green-500/20 text-green-400 px-5 py-2 rounded-full">
                    Active
                  </span>

                </div>

                <p className="text-gray-300 mt-6 text-lg">
                  {item.complaint}
                </p>

              </div>

            ))}

          </div>

        </div>

      </div>

    </div>

  );

}

export default Dashboard;