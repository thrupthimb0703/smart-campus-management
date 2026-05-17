import Sidebar from "../components/Sidebar";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

function Analytics() {

  const data = [

    {
      month: "Jan",
      complaints: 20,
    },

    {
      month: "Feb",
      complaints: 35,
    },

    {
      month: "Mar",
      complaints: 50,
    },

    {
      month: "Apr",
      complaints: 40,
    },

    {
      month: "May",
      complaints: 70,
    },

  ];

  return (

    <div className="flex bg-black text-white min-h-screen">

      <Sidebar />

      <div className="flex-1 p-10">

        <h1 className="text-6xl font-bold text-cyan-400 mb-10">
          Analytics 📈
        </h1>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-14">

          <div className="bg-zinc-900 p-8 rounded-3xl border border-cyan-500 text-center">

            <h2 className="text-5xl font-bold text-cyan-400">
              250+
            </h2>

            <p className="text-gray-400 mt-3">
              Total Complaints
            </p>

          </div>

          <div className="bg-zinc-900 p-8 rounded-3xl border border-purple-500 text-center">

            <h2 className="text-5xl font-bold text-purple-400">
              180+
            </h2>

            <p className="text-gray-400 mt-3">
              Resolved Cases
            </p>

          </div>

          <div className="bg-zinc-900 p-8 rounded-3xl border border-green-500 text-center">

            <h2 className="text-5xl font-bold text-green-400">
              95%
            </h2>

            <p className="text-gray-400 mt-3">
              Satisfaction
            </p>

          </div>

        </div>

        {/* Chart */}
        <div className="bg-zinc-900 p-10 rounded-3xl border border-cyan-500/20">

          <h2 className="text-4xl font-bold text-cyan-400 mb-10">
            Complaint Analytics
          </h2>

          <div style={{ width: "100%", height: 400 }}>

            <ResponsiveContainer>

              <BarChart data={data}>

                <XAxis dataKey="month" />

                <YAxis />

                <Tooltip />

                <Bar
                  dataKey="complaints"
                  fill="#06b6d4"
                  radius={[10, 10, 0, 0]}
                />

              </BarChart>

            </ResponsiveContainer>

          </div>

        </div>

      </div>

    </div>

  );

}

export default Analytics;