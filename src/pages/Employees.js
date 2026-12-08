import { useEffect, useState, useCallback } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { getEmployee } from "../services/employeeService";
import { FaTrash, FaEdit, FaPlus, FaSearch, FaUsers, FaTimes, FaHome } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import useEmployees from "../hooks/useEmployees";
import useEmployeeSearch from "../hooks/useEmployeeSearch";
import { useToast } from "../context/ToastContext";
import EmployeeRow from "../components/EmployeeRow";
import { useAuth } from "../context/AuthContext";


const DEPARTMENTS = ["IT", "HR", "Finance", "Operations", "Sales", "Cricket"];

function Employees() {

    const navigate = useNavigate();
    const toast = useToast();

    const { hasPermission } = useAuth();
    const canAdd = hasPermission("addEmployee");
    const canEdit = hasPermission("editEmployee");
    const canDelete = hasPermission("deleteEmployee");

    const { employees, loading, error, saveEmployee, removeEmployee } = useEmployees();
    const { searchText, setSearchText, filtered } = useEmployeeSearch(employees);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [selectedEmployee, setSelectedEmployee] = useState(null);   
    const [selectedRowEmployeeId, setSelectedRowEmployeeId] = useState(null);
    useEffect(() => {
        if (error) toast.error("Failed to load employees");
    }, [error]);

    const closeModal = () => {
        setIsEditModalOpen(false);
        setSelectedEmployee(null);
    };

    const handleSelectedEmployee = useCallback((employeeId) => {
        setSelectedRowEmployeeId(employeeId);
    }, []);

    const selectedRowEmployee = employees.find(
        (employee) => employee.id === selectedRowEmployeeId
    );

    const handleEdit = useCallback(async (id) => {
    try {
        const employee = await getEmployee(id);
        setSelectedEmployee(employee);
        setIsEditModalOpen(true);
    }
        catch (error) {
            toast.error("Failed to load employee");
        }
    }, [toast]);

    const formik = useFormik({
        enableReinitialize: true,
        initialValues: {
            name: selectedEmployee?.name ?? "",
            email: selectedEmployee?.email ?? "",
            department:
                DEPARTMENTS.find((d) => d.toLowerCase() === String(selectedEmployee?.department ?? "").trim().toLowerCase()) ?? "",
            salary: String(selectedEmployee?.salary ?? ""),
        },

        validationSchema: Yup.object({
            name: Yup.string().trim().required("Please enter employee name"),
            email: Yup.string().trim().required("Please enter email").matches(/^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                "Please enter a valid email. Example: abc@gmail.com"),
            department: Yup.string().required("Please select department"),
            salary: Yup.number().typeError("Salary must be a number").positive("Salary must be greater than 0").required("Please enter salary"),
        }),

        onSubmit: async (values) => {

            if (!selectedEmployee) {
                return;
            }

            try {
                const employeeToUpdate = {
                    ...selectedEmployee,
                    name: values.name.trim(),
                    email: values.email.trim(),
                    department: values.department,
                    salary: Number(values.salary)
                };

                await saveEmployee(employeeToUpdate);
                toast.success("Employee updated successfully");
                closeModal();
            }
            catch (error) {
                console.error(error);
                toast.error("Failed to update employee");
            }
        },
    });

    const inputClass = (field) =>
        `w-full border rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
            formik.touched[field] && formik.errors[field] ? "border-red-500" : "border-slate-300"}`;

            const handleDelete = useCallback(async (id) => {
                const confirmDelete = window.confirm("Are you sure you want delete this employee?");            
                if (!confirmDelete) return;            
                try {
                    await removeEmployee(id);
                    toast.success("Employee deleted successfully");
                }
                catch (error) {
                    toast.error("Failed to delete employee");
                }            
            }, [removeEmployee, toast]);

    // UI
    return (
        <div className="min-h-screen bg-slate-100 p-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
                <div>
                    <h1 className="text-3xl font-bold text-slate-800">
                        Employees
                    </h1>
                    <p className="text-slate-500 mt-1">
                        Manage and view employee records
                    </p>
                </div>

                <div className="flex items-center gap-3">
                    <button
                        onClick={() => navigate("/dashboard")}
                        className="flex items-center gap-2 px-5 py-3 rounded-lg text-blue-600 bg-white border border-blue-200 hover:bg-blue-50 font-medium">
                        <FaHome />
                        Home
                    </button>

                    {canAdd && (
                        <button
                            onClick={() => navigate("/addemployees")} className="mt-4 md:mt-0 flex items-center gap-2 bg-blue-600 text-white px-5 py-2.5 rounded-lg font-medium hover:bg-blue-700 transition shadow">
                            <FaPlus />
                            Add Employee
                        </button>
                    )}
                </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5 mb-6">
                <div className="flex items-center gap-4">
                    <div className="bg-blue-100 p-4 rounded-full">
                        <FaUsers className="text-blue-600 text-xl" />
                    </div>
                    <div>
                        <p className="text-sm text-slate-500">
                            Total Employees
                        </p>
                        <p className="text-2xl font-bold text-slate-800">
                            {employees.length}
                        </p>
                    </div>
                </div>
            </div>

            {/* SEARCH BOX */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 mb-6">
                <div className="relative max-w-md">
                    <FaSearch className="absolute left-3 top-3.5 text-slate-400" />
                    <input type="text" value={searchText} onChange={(e) => setSearchText(e.target.value)}
                        placeholder="Search by name, email or department"
                        className="w-full border border-slate-300 rounded-lg pl-10 pr-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500"/>
                </div>
            </div>

            {/* EMPLOYEE TABLE */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="bg-slate-50 border-b border-slate-200">
                                <th className="text-left px-6 py-4 text-sm font-semibold text-slate-600">ID</th>
                                <th className="text-left px-6 py-4 text-sm font-semibold text-slate-600">Employee</th>
                                <th className="text-left px-6 py-4 text-sm font-semibold text-slate-600">Email</th>
                                <th className="text-left px-6 py-4 text-sm font-semibold text-slate-600">Department</th>
                                <th className="text-left px-6 py-4 text-sm font-semibold text-slate-600">Salary</th>
                                <th className="text-center px-6 py-4 text-sm font-semibold text-slate-600">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {loading ? (

                                /* LOADING STATE */
                                <tr>
                                    <td colSpan="6" className="text-center py-12 text-slate-500">
                                        Loading employees...
                                    </td>
                                </tr>

                            ) : filtered.length > 0 ? (
                                filtered.map((employee) => (
                                    <EmployeeRow key={employee.id} employee={employee} onEdit={handleEdit} onDelete={handleDelete}
                                        canEdit={canEdit} canDelete={canDelete} onSelect={handleSelectedEmployee}/>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="6" className="text-center py-12 text-slate-500">
                                        <FaUsers className="mx-auto text-4xl text-slate-300 mb-3" />
                                        <p className="font-medium">No employees found</p>
                                        <p className="text-sm mt-1">
                                            {searchText ? "No employees match your search." : "Add an employee to get started."}
                                        </p>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
            {selectedRowEmployee && (
                <div className="mt-6 p-5 bg-green-50 border border-green-200 rounded-xl">

                    <div className="flex justify-between items-center mb-3">
                        <h3 className="text-lg font-semibold text-green-800">
                            Selected Employee Details
                        </h3>

                        <button
                            onClick={() => setSelectedRowEmployeeId(null)}
                            className="text-red-500 hover:text-red-700"
                        >
                            Clear
                        </button>
                    </div>

                    <p><strong>ID:</strong> {selectedRowEmployee.id}</p>
                    <p><strong>Name:</strong> {selectedRowEmployee.name}</p>
                    <p><strong>Email:</strong> {selectedRowEmployee.email}</p>
                    <p><strong>Department:</strong> {selectedRowEmployee.department}</p>

                </div>
            )}
            {isEditModalOpen && selectedEmployee && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
                    <form onSubmit={formik.handleSubmit} noValidate className="bg-white rounded-2xl shadow-2xl w-full max-w-lg p-6">
                        <div className="flex justify-between items-center mb-6">
                            <div>
                                <h2 className="text-2xl font-bold text-slate-800">
                                    Edit Employee
                                </h2>
                                <p className="text-sm text-slate-500 mt-1">
                                    Update employee information
                                </p>
                            </div>
                            <button type="button" onClick={closeModal} className="p-2 rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700">
                                <FaTimes />
                            </button>
                        </div>
                        <div className="mb-4">
                            <label className="block mb-2 font-medium text-slate-700">
                                Name<span className="text-red-500 ml-1">*</span>
                            </label>
                            <input type="text" name="name" value={formik.values.name} onChange={formik.handleChange} onBlur={formik.handleBlur} className={inputClass("name")}/>
                            {formik.touched.name && formik.errors.name && (
                                <p className="text-red-500 text-sm mt-1">{formik.errors.name}</p>
                            )}
                        </div>
                        <div className="mb-4">
                            <label className="block mb-2 font-medium text-slate-700">
                                Email<span className="text-red-500 ml-1">*</span>
                            </label>
                            <input type="email" name="email" value={formik.values.email} onChange={formik.handleChange}
                            onBlur={formik.handleBlur} className={inputClass("email")}/>
                            {formik.touched.email && formik.errors.email && (
                                <p className="text-red-500 text-sm mt-1">{formik.errors.email}</p>
                            )}
                        </div>

                        <div className="mb-4">
                            <label className="block mb-2 font-medium text-slate-700">
                                Department<span className="text-red-500 ml-1">*</span>
                            </label>
                            <select name="department" value={formik.values.department} onChange={formik.handleChange}
                            onBlur={formik.handleBlur} className={`${inputClass("department")} bg-white`}>
                                <option value="">Select Department</option>
                                {DEPARTMENTS.map((d) => (<option key={d} value={d}>{d}</option>))}
                            </select>
                            {formik.touched.department && formik.errors.department && (
                                <p className="text-red-500 text-sm mt-1">{formik.errors.department}</p>
                            )}
                        </div>                        
                        <div className="mb-6">
                            <label className="block mb-2 font-medium text-slate-700">
                                Salary<span className="text-red-500 ml-1">*</span>
                            </label>
                            <input type="number" name="salary" value={formik.values.salary} onChange={formik.handleChange}
                                onBlur={formik.handleBlur} className={inputClass("salary")}/>
                            {formik.touched.salary && formik.errors.salary && (
                                <p className="text-red-500 text-sm mt-1">{formik.errors.salary}</p>
                            )}
                        </div>
                        <div className="flex justify-end gap-3">
                            <button type="button" onClick={closeModal}
                                className="px-5 py-2.5 bg-slate-100 text-slate-700 rounded-lg font-medium hover:bg-slate-200">
                                Cancel
                            </button>

                            <button type="submit" disabled={formik.isSubmitting}
                                className="px-5 py-2.5 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 disabled:opacity-60">
                                Update Employee
                            </button>
                        </div>
                    </form>
                </div>
            )}
        </div>
    );
}

export default Employees;