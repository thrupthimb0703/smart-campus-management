import Sidebar from "../components/Sidebar";

function Settings() {

  return (

    <div className="flex bg-black text-white min-h-screen">

      <Sidebar />

      <div className="flex-1 p-10">

        <h1 className="text-6xl font-bold text-cyan-400 mb-12">
          Settings ⚙️
        </h1>

        {/* Profile Settings */}
        <div className="bg-zinc-900 border border-cyan-500/20 rounded-3xl p-8 mb-10">

          <h2 className="text-4xl font-bold text-cyan-400 mb-8">
            Profile Settings 👤
          </h2>

          <div className="space-y-6">

            <input
              type="text"
              placeholder="Admin Name"
              className="w-full p-4 rounded-xl bg-black border border-cyan-500 outline-none"
            />

            <input
              type="email"
              placeholder="Admin Email"
              className="w-full p-4 rounded-xl bg-black border border-cyan-500 outline-none"
            />

            <button className="bg-cyan-500 hover:bg-cyan-400 transition px-8 py-3 rounded-2xl text-black font-bold">
              Save Changes 💾
            </button>

          </div>

        </div>

        {/* Notifications */}
        <div className="bg-zinc-900 border border-purple-500/20 rounded-3xl p-8 mb-10">

          <h2 className="text-4xl font-bold text-purple-400 mb-8">
            Notifications 🔔
          </h2>

          <div className="space-y-5 text-lg">

            <div className="flex justify-between items-center bg-black p-5 rounded-2xl">

              <span>Email Notifications</span>

              <button className="bg-green-500 px-5 py-2 rounded-xl text-black font-bold">
                ON
              </button>

            </div>

            <div className="flex justify-between items-center bg-black p-5 rounded-2xl">

              <span>Complaint Alerts</span>

              <button className="bg-green-500 px-5 py-2 rounded-xl text-black font-bold">
                ON
              </button>

            </div>

          </div>

        </div>

        {/* Theme */}
        <div className="bg-zinc-900 border border-green-500/20 rounded-3xl p-8">

          <h2 className="text-4xl font-bold text-green-400 mb-8">
            Appearance 🎨
          </h2>

          <div className="flex gap-6">

            <button className="bg-black border border-cyan-500 px-8 py-4 rounded-2xl">
              Dark Mode 🌙
            </button>

            <button className="bg-white text-black px-8 py-4 rounded-2xl">
              Light Mode ☀️
            </button>

          </div>

        </div>

      </div>

    </div>

  );

}

export default Settings;