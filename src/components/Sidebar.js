import { Link, useNavigate } from "react-router-dom";
import { FaBars, FaHome, FaUsers, FaUserPlus, FaCog, FaSignOutAlt } from "react-icons/fa";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";

function Sidebar() {
    const [collapsed, setCollapsed] = useState(false);

    const navigate = useNavigate();
    const { logout } = useAuth();
    const toast = useToast();

    const handleLogout = () => {
        logout();                                    // deletes token + username
        toast.info("You have been logged out.");
        navigate("/login", { replace: true });
    };
    return (
        <div
            className={`bg-slate-900 text-white min-h-screen transition-all duration-300 ${collapsed ? "w-20" : "w-80"}`}>

            <div className="flex items-center justify-between p-4 border-b border-slate-700">

                {!collapsed && (
                    <h1 className="text-xl font-bold">
                        Employee Management
                    </h1>
                )}

                <button onClick={() => setCollapsed(!collapsed)} className="text-white hover:text-blue-400" title="Minimize / Expand Sidebar">
                    <FaBars />
                </button>
            </div>

            <div className="mt-4">
                <button
                    onClick={() => navigate("/dashboard")} className="group relative w-full flex items-center gap-4 px-5 py-3 hover:bg-slate-700 transition">
                    <FaHome />

                    {!collapsed && (
                        <span>Dashboard</span>
                    )}
                     <span className="absolute top-full left-1/2 -translate-x-1/2 z-50 mt-1 whitespace-nowrap rounded-md
                        bg-gray-800 px-3 py-2 text-sm text-white shadow-lg hidden group-hover:block">
                        Dashboard
                    </span>
                </button>
               
                <button
                    onClick={() => navigate("/employees")} className="group relative w-full flex items-center gap-4 px-5 py-3 hover:bg-slate-700 transition">
                    <FaUsers />

                    {!collapsed && (
                        <span>Employees</span>
                    )}
                    <span className="absolute top-full left-1/2 -translate-x-1/2 z-50 mt-1 whitespace-nowrap rounded-md
                        bg-gray-800 px-3 py-2 text-sm text-white shadow-lg hidden group-hover:block">
                        Employees
                    </span>
                </button>

                <button
                    onClick={() => navigate("/addemployees")} className="group relative w-full flex items-center gap-4 px-5 py-3 hover:bg-slate-700 transition">
                    <FaUserPlus />

                    {!collapsed && (
                        <span>Add Employee</span>
                    )}
                   
                    <span className="absolute top-full left-0 z-50 mt-1 whitespace-nowrap rounded-md bg-gray-800 px-3 py-2 text-sm text-white shadow-lg hidden group-hover:block">
                        Add Employee
                    </span>

                </button>
            </div>
           
            <div className="absolute bottom-4">

                <button
                    onClick={handleLogout} className="w-full flex items-center gap-4 px-5 py-3 hover:bg-red-700 transition">
                    <FaSignOutAlt />
                    {!collapsed && (
                        <span>Logout</span>
                    )}
                </button>
            </div>
        </div>
    );
}

export default Sidebar;
