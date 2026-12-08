// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { addEmployees } from "../services/employeeService";
// import {
//     FaTrash,
//     FaEdit,
//     FaPlus,
//     FaSearch,
//     FaUsers,
//     FaTimes,
//     FaHome
// } from "react-icons/fa";

// function AddEmployee() {
//   // Stores values by user.
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [department, setDepartment] = useState("");
//   const [salary, setSalary] = useState("");
//   const [emailError, setEmailError] = useState("");

//   // Used to navigate to another page after adding the employee.
//   const navigate = useNavigate();

//   // Handles Add Employee button click.
//   const handleSubmit = async () => {
//     // Check whether all required fields are entered.
//     if (!name || !email || !department || !salary) {
//       alert("Please enter all fields");
//       return;
//     }

//     try {
//       // Create employee object that matches the Web API model.
//       const employee = {
//         id: 0,
//         name: name,
//         email: email,
//         department: department,
//         salary: Number(salary),
//       };

//       // Send employee data from React to the API.
//       const result = await addEmployees(employee);
//       console.log("Employee added:", result);
//       alert("Employee added successfully");

//       // Navigate back to the Employees page.
//       navigate("/employees");
//     } catch (error) {
//       // Handles API/network errors.
//       console.error("Error adding employee:", error);

//       alert("Failed to add employee");
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-100 p-8">
//       {/* Page Header */}
//       <div className="max-w-5xl mx-auto mb-8">
//         <div className="flex items-center gap-4">
//           {/* Employee Icon */}
//           <div className="bg-blue-600 text-white p-3 rounded-xl shadow-md text-2xl">
//             👤
//           </div>

//           <div>
//             <h1 className="text-3xl font-bold text-gray-800">Add Employee</h1>

//             <p className="text-gray-500 mt-1">Create a new employee record</p>
//           </div>
//         </div>
//       </div>

//       {/* Main Form Card */}
//       <div className="max-w-5xl mx-auto">
//         <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
//           {/* Card Header */}
//           <div className="bg-gradient-to-r from-blue-600 to-indigo-600 px-8 py-5">

//     <div className="flex items-center justify-between">

//         {/* Left side */}
//         <div>
//             <h2 className="text-xl font-semibold text-white">
//                 Employee Information
//             </h2>

//             <p className="text-blue-100 text-sm mt-1">
//                 Enter the employee details below
//             </p>
//         </div>


//         {/* Right side */}
//         <button
//             onClick={() => navigate("/dashboard")}
//             className="
//                 flex
//                 items-center
//                 gap-2
//                 px-5
//                 py-3
//                 rounded-lg
//                 text-blue-600
//                 bg-white
//                 border
//                 border-blue-200
//                 hover:bg-blue-50
//                 transition
//                 font-medium
//             "
//         >
//             <FaHome />
//             Home
//         </button>

//     </div>

//           </div>

//           {/* Form Content */}
//           <div className="p-8">
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//               {/* Name */}
//               <div>
//                 <label className="block text-sm font-semibold text-gray-700 mb-2">
//                   Employee Name
//                   <span className="text-red-500 ml-1">*</span>
//                 </label>

//                 <input
//                   type="text"
//                   value={name}
//                   onChange={(e) => setName(e.target.value)}
//                   placeholder="Enter employee name"
//                   className="w-full border border-gray-300 rounded-lg px-4 py-3
//                                     focus:outline-none focus:ring-2 focus:ring-blue-500
//                                     focus:border-blue-500 transition"
//                 />
//               </div>

//               {/* Email */}
//               <div className="mb-4">
//                 <label className="block font-medium mb-2">Email</label>

//                 <input
//                   type="email"
//                   value={email}
//                   onChange={(e) => {
//                     const value = e.target.value;
//                     setEmail(value);

//                     // Email format validation
//                     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

//                     if (value && !emailRegex.test(value)) {
//                       setEmailError(
//                         "Please enter a valid email. Example: abc@gmail.com"
//                       );
//                     } else {
//                       setEmailError("");
//                     }
//                   }}
//                   placeholder="Enter email"
//                   className={`w-full border rounded-md px-3 py-2 
//             ${emailError ? "border-red-500" : "border-gray-300"}`}
//                 />

//                 {/* Display validation message */}
//                 {emailError && (
//                   <p className="text-red-500 text-sm mt-1">{emailError}</p>
//                 )}
//               </div>

//               {/* Department */}
//               <div>
//                 <label className="block text-sm font-semibold text-gray-700 mb-2">
//                   Department
//                   <span className="text-red-500 ml-1">*</span>
//                 </label>

//                 <select
//                   value={department}
//                   onChange={(e) => setDepartment(e.target.value)}
//                   className="w-full border border-gray-300 rounded-lg px-4 py-3
//                                     bg-white focus:outline-none focus:ring-2 focus:ring-blue-500
//                                     focus:border-blue-500 transition"
//                 >
//                   <option value="">Select Department</option>

//                   <option value="IT">IT</option>

//                   <option value="HR">HR</option>

//                   <option value="Finance">Finance</option>

//                   <option value="Operations">Operations</option>

//                   <option value="Sales">Sales</option>
//                 </select>
//               </div>

//               {/* Salary */}
//               <div>
//                 <label className="block text-sm font-semibold text-gray-700 mb-2">
//                   Salary
//                   <span className="text-red-500 ml-1">*</span>
//                 </label>

//                 <input
//                   type="number"
//                   value={salary}
//                   onChange={(e) => setSalary(e.target.value)}
//                   placeholder="Enter salary"
//                   className="w-full border border-gray-300 rounded-lg px-4 py-3
//                                     focus:outline-none focus:ring-2 focus:ring-blue-500
//                                     focus:border-blue-500 transition"
//                 />
//               </div>
//             </div>

//             {/* Horizontal Divider */}
//             <div className="border-t border-gray-200 my-8"></div>

//             {/* Buttons */}
//             <div className="flex justify-end gap-4">
//               {/* Cancel Button */}
//               <button
//                 type="button"
//                 onClick={() => navigate("/employees")}
//                 className="px-6 py-3 border border-gray-300
//                                 text-gray-700 rounded-lg font-medium
//                                 hover:bg-gray-100 transition"
//               >
//                 Cancel
//               </button>

//               {/* Add Employee Button */}
//               <button
//                 type="button"
//                 onClick={handleSubmit}
//                 className="px-8 py-3 bg-blue-600
//                                 text-white rounded-lg font-semibold
//                                 hover:bg-blue-700 shadow-md
//                                 hover:shadow-lg transition"
//               >
//                 + Add Employee
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default AddEmployee;

//Added below full code to add alert message using Formik forms.
import { useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import * as Yup from "yup";
import { addEmployees } from "../services/employeeService";
import { FaHome } from "react-icons/fa";

function AddEmployee() {
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      department: "",
      salary: "",
    },

    validationSchema: Yup.object({
      name: Yup.string().trim().required("Please enter employee name"),
      email: Yup.string()
        .trim()
        .email("Please enter a valid email. Example: abc@gmail.com")
        .required("Please enter email"),
      department: Yup.string().required("Please select department"),
      salary: Yup.number()
        .typeError("Salary must be a number")
        .positive("Salary must be greater than 0")
        .required("Please enter salary"),
    }),

    onSubmit: async (values, { setStatus }) => {
      setStatus("");

      try {
        // Create employee object that matches the Web API model.
        const employee = {
          id: 0,
          name: values.name.trim(),
          email: values.email.trim(),
          department: values.department,
          salary: Number(values.salary),
        };

        const result = await addEmployees(employee);
        console.log("Employee added:", result);

        // Navigate back to the Employees page.
        navigate("/employees");
      } catch (error) {
        console.error("Error adding employee:", error);
        setStatus("Failed to add employee. Please try again.");
      }
    },
  });

  // Adds red border when a field has an error
  const borderClass = (field) =>
    formik.touched[field] && formik.errors[field]
      ? "border-red-500"
      : "border-gray-300";

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-100 p-8">
      {/* Page Header */}
      <div className="max-w-5xl mx-auto mb-8">
        <div className="flex items-center gap-4">
          <div className="bg-blue-600 text-white p-3 rounded-xl shadow-md text-2xl">
            👤
          </div>

          <div>
            <h1 className="text-3xl font-bold text-gray-800">Add Employee</h1>
            <p className="text-gray-500 mt-1">Create a new employee record</p>
          </div>
        </div>
      </div>

      {/* Main Form Card */}
      <div className="max-w-5xl mx-auto">
        <form
          onSubmit={formik.handleSubmit}
          noValidate
          className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden"
        >
          {/* Card Header */}
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 px-8 py-5">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-semibold text-white">
                  Employee Information
                </h2>
                <p className="text-blue-100 text-sm mt-1">
                  Enter the employee details below
                </p>
              </div>

              <button
                type="button"
                onClick={() => navigate("/dashboard")}
                className="flex items-center gap-2 px-5 py-3 rounded-lg text-blue-600
                           bg-white border border-blue-200 hover:bg-blue-50
                           transition font-medium"
              >
                <FaHome />
                Home
              </button>
            </div>
          </div>

          {/* Form Content */}
          <div className="p-8">
            {/* Server error */}
            {formik.status && (
              <div className="mb-6 p-3 rounded-md bg-red-100 text-red-700 text-sm">
                {formik.status}
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Name */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Employee Name
                  <span className="text-red-500 ml-1">*</span>
                </label>

                <input
                  type="text"
                  name="name"
                  value={formik.values.name}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  placeholder="Enter employee name"
                  className={`w-full border ${borderClass("name")} rounded-lg px-4 py-3
                              focus:outline-none focus:ring-2 focus:ring-blue-500
                              focus:border-blue-500 transition`}
                />
                {formik.touched.name && formik.errors.name && (
                  <p className="text-red-500 text-sm mt-1">{formik.errors.name}</p>
                )}
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Email
                  <span className="text-red-500 ml-1">*</span>
                </label>

                <input
                  type="email"
                  name="email"
                  value={formik.values.email}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  placeholder="Enter email"
                  className={`w-full border ${borderClass("email")} rounded-lg px-4 py-3
                              focus:outline-none focus:ring-2 focus:ring-blue-500
                              focus:border-blue-500 transition`}
                />
                {formik.touched.email && formik.errors.email && (
                  <p className="text-red-500 text-sm mt-1">{formik.errors.email}</p>
                )}
              </div>

              {/* Department */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Department
                  <span className="text-red-500 ml-1">*</span>
                </label>

                <select
                  name="department"
                  value={formik.values.department}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  className={`w-full border ${borderClass("department")} rounded-lg px-4 py-3
                              bg-white focus:outline-none focus:ring-2 focus:ring-blue-500
                              focus:border-blue-500 transition`}
                >
                  <option value="">Select Department</option>
                  <option value="IT">IT</option>
                  <option value="HR">HR</option>
                  <option value="Finance">Finance</option>
                  <option value="Operations">Operations</option>
                  <option value="Sales">Sales</option>
                </select>
                {formik.touched.department && formik.errors.department && (
                  <p className="text-red-500 text-sm mt-1">
                    {formik.errors.department}
                  </p>
                )}
              </div>

              {/* Salary */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Salary
                  <span className="text-red-500 ml-1">*</span>
                </label>

                <input
                  type="number"
                  name="salary"
                  value={formik.values.salary}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  placeholder="Enter salary"
                  className={`w-full border ${borderClass("salary")} rounded-lg px-4 py-3
                              focus:outline-none focus:ring-2 focus:ring-blue-500
                              focus:border-blue-500 transition`}
                />
                {formik.touched.salary && formik.errors.salary && (
                  <p className="text-red-500 text-sm mt-1">{formik.errors.salary}</p>
                )}
              </div>
            </div>

            <div className="border-t border-gray-200 my-8"></div>

            {/* Buttons */}
            <div className="flex justify-end gap-4">
              <button
                type="button"
                onClick={() => navigate("/employees")}
                className="px-6 py-3 border border-gray-300 text-gray-700
                           rounded-lg font-medium hover:bg-gray-100 transition"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={formik.isSubmitting}
                className="px-8 py-3 bg-blue-600 text-white rounded-lg font-semibold
                           hover:bg-blue-700 shadow-md hover:shadow-lg transition
                           disabled:opacity-60"
              >
                {formik.isSubmitting ? "Adding..." : "+ Add Employee"}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddEmployee;
