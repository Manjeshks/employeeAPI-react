import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import MainContent from "../components/MainContent";
import EmployeeCounter from "../components/EmployeeCounter";

function Dashboard() {
  return (
    <div className="min-h-screen bg-slate-100">

      {/* Top navigation bar */}
      <Navbar />

      <div className="flex">

        {/* Left side navigation */}
        <Sidebar />

        {/* Main dashboard area */}
        <MainContent />
        {/* <EmployeeCounter /> */}
      </div>

    </div>
  );
}

export default Dashboard;
