import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import * as Yup from "yup";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { registerUser } from "../services/userService";
import { useToast } from "../context/ToastContext";

function Register() {
  const navigate = useNavigate();
  const toast = useToast();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const formik = useFormik({
    initialValues: {
      username: "",
      email: "",
      password: "",
      confirmPassword: "",
    },

    // Validation rules
    validationSchema: Yup.object({
      username: Yup.string().trim().required("Please enter username"),
      email: Yup.string()
        .trim()
        .email("Please enter a valid email")
        .required("Please enter email"),
      password: Yup.string().required("Please enter password"),
      confirmPassword: Yup.string()
        .required("Please enter confirm password")
        .oneOf([Yup.ref("password")], "Passwords do not match"),
    }),
    
    onSubmit: async (values, { setStatus }) => {
      setStatus("");

      try {
        await registerUser(values.username, values.email, values.password);
        toast.success("Registration successful. Please login.");
        navigate("/login");
      } catch (error) {
        console.error("Registration failed:", error);

        // The API sends a message such as "Username already exists" or "Email already registered"
        if (error.response?.status === 409) {
          toast.error(error.response.data);
        } else {
          toast.error("Registration failed. Please try again.");
        }
      }
    },
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-700 via-blue-600 to-indigo-800 flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        {/* Application heading */}
        <div className="text-center text-white mb-6">
          <h1 className="text-3xl font-bold">Employee Management</h1>
          <p className="mt-2 text-blue-100">Create your account</p>
        </div>

        {/* Register Card */}
        <form
          onSubmit={formik.handleSubmit}
          noValidate
          className="bg-white rounded-2xl shadow-2xl p-8"
        >
          <h2 className="text-2xl font-bold text-gray-800 text-center mb-6">
            Register
          </h2>

          {/* Server error (409 / other) */}
          {formik.status && (
            <div className="mb-4 p-2 rounded-md bg-red-100 text-red-700 text-sm">
              {formik.status}
            </div>
          )}

          {/* Username */}
          <div className="mb-4">
            <label className="block mb-2 font-medium text-gray-700">Username</label>
            <input
              type="text"
              name="username"
              value={formik.values.username}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              placeholder="Enter username"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {formik.touched.username && formik.errors.username && (
              <p className="text-red-600 text-sm mt-1">{formik.errors.username}</p>
            )}
          </div>

          {/* Email */}
          <div className="mb-4">
            <label className="block mb-2 font-medium text-gray-700">Email</label>
            <input
              type="email"
              name="email"
              value={formik.values.email}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              placeholder="Enter email"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {formik.touched.email && formik.errors.email && (
              <p className="text-red-600 text-sm mt-1">{formik.errors.email}</p>
            )}
          </div>

          {/* Password */}
          <div className="mb-4">
            <label className="block mb-2 font-medium text-gray-700">Password</label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={formik.values.password}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                placeholder="Enter password"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 pr-10 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute inset-y-0 right-3 flex items-center text-gray-500 hover:text-gray-700"
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
            {formik.touched.password && formik.errors.password && (
              <p className="text-red-600 text-sm mt-1">{formik.errors.password}</p>
            )}
          </div>

          {/* Confirm Password */}
          <div className="mb-6">
            <label className="block mb-2 font-medium text-gray-700">
              Confirm Password
            </label>
            <div className="relative">
              <input
                type={showConfirmPassword ? "text" : "password"}
                name="confirmPassword"
                value={formik.values.confirmPassword}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                placeholder="Confirm password"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 pr-10 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword((prev) => !prev)}
                aria-label={
                  showConfirmPassword ? "Hide confirm password" : "Show confirm password"
                }
                className="absolute inset-y-0 right-3 flex items-center text-gray-500 hover:text-gray-700"
              >
                {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
            {formik.touched.confirmPassword && formik.errors.confirmPassword && (
              <p className="text-red-600 text-sm mt-1">
                {formik.errors.confirmPassword}
              </p>
            )}
          </div>

          {/* Register button */}
          <div className="flex justify-center">
            <button
              type="submit"
              disabled={formik.isSubmitting}
              className="w-1/2 bg-blue-600 text-white py-2.5 rounded-lg font-medium hover:bg-blue-700 disabled:opacity-50"
            >
              {formik.isSubmitting ? "Registering..." : "Register"}
            </button>
          </div>

          {/* Login link */}
          <div className="text-center mt-5 text-sm text-gray-600">
            <span>Already have an account?</span>
            <button
              type="button"
              onClick={() => navigate("/login")}
              className="ml-1 text-blue-600 font-medium hover:underline"
            >
              Login
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Register;