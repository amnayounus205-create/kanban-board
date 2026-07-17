import Sidebar from "../components/layout/Sidebar";
import Navbar from "../components/layout/Navbar";

export default function DashboardLayout({ children }) {
  return (
    <div className="min-h-screen flex bg-[#F8FAFC]">

      {/* Sidebar */}
      <Sidebar />

      {/* Content */}
      <div className="flex-1 flex flex-col overflow-hidden">

        <Navbar />

        <main className="flex-1 overflow-y-auto px-8 py-7">
          <div className="max-w-[1600px] mx-auto">
            {children}
          </div>
        </main>

      </div>

    </div>
  );
}