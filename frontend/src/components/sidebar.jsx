import { Link } from "react-router-dom";

function Sidebar() {

  return (

    <div className="w-72 min-h-screen bg-zinc-900 border-r border-cyan-500/20 flex flex-col justify-between p-8">

      <div>

        <h1 className="text-4xl font-bold text-cyan-400 mb-12">
          Smart Campus 🚀
        </h1>

        <div className="space-y-5 text-lg">

          <Link
            to="/dashboard"
            className="block bg-cyan-500/20 hover:bg-cyan-500/30 transition p-4 rounded-2xl"
          >
            Dashboard 📊
          </Link>

          <Link
            to="/complaints"
            className="block bg-zinc-800 hover:bg-zinc-700 transition p-4 rounded-2xl"
          >
            Complaints 📝
          </Link>

          <Link
            to="/analytics"
            className="block bg-zinc-800 hover:bg-zinc-700 transition p-4 rounded-2xl"
          >
            Analytics 📈
          </Link>

          <Link
            to="/settings"
            className="block bg-zinc-800 hover:bg-zinc-700 transition p-4 rounded-2xl"
          >
            Settings ⚙️
          </Link>

          <Link
            to="/"
            className="block bg-zinc-800 hover:bg-zinc-700 transition p-4 rounded-2xl"
          >
            Home 🏠
          </Link>

        </div>

      </div>

      {/* Admin Profile */}

      <div className="bg-black border border-cyan-500/20 rounded-3xl p-5 mt-10">

        <div className="flex items-center gap-4">

          <div className="w-14 h-14 rounded-full bg-cyan-500 flex items-center justify-center text-2xl font-bold text-black">
            A
          </div>

          <div>

            <h2 className="text-xl font-bold text-cyan-400">
              Admin
            </h2>

            <p className="text-gray-400 text-sm">
              Smart Campus Team
            </p>

          </div>

        </div>

      </div>

    </div>

  );

}

export default Sidebar;