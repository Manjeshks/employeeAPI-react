import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getEmployee } from "../services/employeeService";
import { useToast } from "../context/ToastContext";

function EditEmployee() {
  const { id } = useParams();
  const navigate = useNavigate();
  const toast = useToast();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [department, setDepartment] = useState("");
  const [salary, setSalary] = useState("");

  useEffect(() => {
    const loadEmployee = async () => {
      if (!id) {
        return;
      }
      try {
        const employee = await getEmployee(Number(id));

        setName(employee.name);
        setEmail(employee.email);
        setDepartment(employee.department);
        setSalary(employee.salary.toString());
      } catch (error) {
        console.error(error);
        alert("Failed to load employees");
      }
    };
    loadEmployee();
  }, [id]);

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">Edit Employee</h1>

      <div className="max-w-xl bg-white p-6 rounded-lg shadow">
        {/* Name */}

        <div className="mb-4">
          <label className="block mb-2 font-medium">Name</label>

          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full border rounded-md px-3 py-2"
          />
        </div>

        {/* Email */}

        <div className="mb-4">
          <label className="block mb-2 font-medium">Email</label>

          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border rounded-md px-3 py-2"
          />
        </div>

        {/* Department */}

        <div className="mb-4">
          <label className="block mb-2 font-medium">Department</label>

          <input
            type="text"
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
            className="w-full border rounded-md px-3 py-2"
          />
        </div>

        {/* Salary */}

        <div className="mb-6">
          <label className="block mb-2 font-medium">Salary</label>

          <input
            type="number"
            value={salary}
            onChange={(e) => setSalary(e.target.value)}
            className="w-full border rounded-md px-3 py-2"
          />
        </div>

        <button className="w-full bg-green-600 text-white py-2 rounded-md hover:bg-green-700">
          Update Employee
        </button>
      </div>
    </div>
  );
}

export default EditEmployee;
