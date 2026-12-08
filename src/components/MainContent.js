import { useEffect, useState } from "react";
import { getEmployees } from "../services/employeeService";
import RoleSwitcher from "./RoleSwitcher";
import useUserStore from "../store/useUserStore";

function MainContent() {

  const [employees, setEmployees] = useState([]);
  const username = useUserStore((state) => state.username);
  const role = useUserStore((state) => state.role);

  const loadEmployees = async () => {
    try {
      const data = await getEmployees();      
      setEmployees(data);
    } catch (error) {
      console.error("Failed to load employees:", error);
    }
  };  
  
  useEffect(() => {
    loadEmployees();
  }, []);

  return (
    <main className="flex-1 p-8 bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-100 min-h-[calc(100vh-64px)]">
      <div className="mb-8">
      <h2 className="text-2xl font-semibold">
          Welcome <span className="text-blue-800">{username}</span>
      </h2>

      <p className="text-gray-500">
          Your Role: {role}
      </p>
        <RoleSwitcher/>
        <p className="text-gray-500 mt-1">
          Employee Management Overview
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">     
        <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm font-medium">
                Total Employees
              </p>
              <h2 className="text-4xl font-bold text-blue-600 mt-2">
                {employees.length}
              </h2>
            </div>
            <div className="bg-blue-100 rounded-full p-4 text-2xl">
              👥
            </div>
          </div>
          <p className="text-gray-400 text-sm mt-4">
            Employees currently registered
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm font-medium">
                Employee Records
              </p>
              <h2 className="text-4xl font-bold text-green-600 mt-2">
                {employees.length}
              </h2>
            </div>
            <div className="bg-green-100 rounded-full p-4 text-2xl">
              ✓
            </div>
          </div>

          <p className="text-gray-400 text-sm mt-4">
            Records available in database
          </p>
        </div>  
      </div>
     
      <div className="mt-8 bg-white rounded-2xl shadow-md p-8">
        <h2 className="text-2xl font-semibold text-gray-800">
          Welcome to Employee Management System
        </h2>
        <p className="text-gray-500 mt-3">
          Manage employee records, add new employees, update existing
          information and view employee details from the navigation menu.
        </p>
      </div>
    </main>
  );
}

export default MainContent;
