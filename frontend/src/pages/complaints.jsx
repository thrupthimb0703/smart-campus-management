import { useState } from "react";
import Sidebar from "../components/Sidebar";

function Complaints() {

  const [complaints, setComplaints] = useState([

    {
      name: "Vinay",
      department: "CSE",
      complaint: "Projector is not working in classroom.",
      status: "Pending",
    },

    {
      name: "Rahul",
      department: "ECE",
      complaint: "Fan is not working properly.",
      status: "Pending",
    },

    {
      name: "Ananya",
      department: "ISE",
      complaint: "WiFi connection is too slow.",
      status: "Pending",
    },

  ]);

  const updateStatus = (index, newStatus) => {

    const updatedComplaints = [...complaints];

    updatedComplaints[index].status = newStatus;

    setComplaints(updatedComplaints);

  };

  return (

    <div className="flex bg-black text-white min-h-screen">

      <Sidebar />

      <div className="flex-1 p-10">

        <h1 className="text-6xl font-bold text-cyan-400 mb-12">
          Complaint Management 📝
        </h1>

        <div className="space-y-8">

          {complaints.map((item, index) => (

            <div
              key={index}
              className="bg-zinc-900 border border-cyan-500/20 rounded-3xl p-8"
            >

              <div className="flex justify-between items-start">

                <div>

                  <h2 className="text-3xl font-bold text-cyan-400">
                    {item.name}
                  </h2>

                  <p className="text-purple-400 mt-2 text-lg">
                    {item.department}
                  </p>

                </div>

                <span
                  className={`px-5 py-2 rounded-full font-bold ${
                    item.status === "Resolved"
                      ? "bg-green-500/20 text-green-400"
                      : item.status === "Rejected"
                      ? "bg-red-500/20 text-red-400"
                      : "bg-yellow-500/20 text-yellow-400"
                  }`}
                >
                  {item.status}
                </span>

              </div>

              <p className="text-gray-300 mt-6 text-lg">
                {item.complaint}
              </p>

              <div className="flex gap-5 mt-8">

                <button
                  onClick={() =>
                    updateStatus(index, "Resolved")
                  }
                  className="bg-green-500 hover:bg-green-400 transition px-6 py-3 rounded-2xl text-black font-bold"
                >
                  Resolve ✅
                </button>

                <button
                  onClick={() =>
                    updateStatus(index, "Rejected")
                  }
                  className="bg-red-500 hover:bg-red-400 transition px-6 py-3 rounded-2xl text-black font-bold"
                >
                  Reject ❌
                </button>

              </div>

            </div>

          ))}

        </div>

      </div>

    </div>

  );

}

export default Complaints;