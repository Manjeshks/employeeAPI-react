import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import * as Yup from "yup";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { loginUser } from "../services/userService";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import useUserStore from "../store/useUserStore";

function Login() {
    const { login } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const toast = useToast();
    const [showPassword, setShowPassword] = useState(false);
    const setUser = useUserStore((state) => state.setUser);

    const redirectTo = location.state?.from?.pathname || "/dashboard";

    const formik = useFormik({
        initialValues: {
            username: "",
            password: "",
        },

        validationSchema: Yup.object({
            username: Yup.string().trim().required("Please enter Username"),
            password: Yup.string().required("Please enter Password"),
        }),

        onSubmit: async (values) => {
            try {
                const result = await loginUser(values.username, values.password);
                login(result.token, result.username, "Admin");   
                toast.success(`Welcome back, ${result.username}!`);
                setUser(result.username, "Admin");
                navigate(redirectTo, { replace: true });
            } catch (error) {
                console.error("Login failed:", error);

                if (error.response?.status === 404) {
                    toast.error("Username not found. Please check your username or register.");
                } else if (error.response?.status === 401) {
                    toast.error("Invalid password. Please try again.");
                } else {
                    toast.error("Something went wrong. Login failed.");
                }
            }
        },
    });

    return (
        <div className="min-h-screen bg-blue-400 flex justify-center items-center">
            <form
                onSubmit={formik.handleSubmit}
                className="bg-white p-8 rounded-lg shadow-lg w-96">
                <h1 className="text-2xl font-bold text-center text-green-600 mb-2">
                    Employee Management
                </h1>
                <h2 className="text-xl text-center mb-6 text-yellow-600">Login</h2>

                {formik.status && (
                    <div className="mb-4 p-2 rounded-md bg-red-100 text-red-700 text-sm">
                        {formik.status}
                    </div>
                )}

                <div className="mb-4">
                    <label className="block mb-2 font-medium">Username</label>
                    <input
                        type="text"
                        name="username"
                        value={formik.values.username}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        placeholder="Enter Username"
                        className="w-full border rounded-md px-3 py-2"
                    />
                    {formik.touched.username && formik.errors.username && (
                        <p className="text-red-600 text-sm mt-1">{formik.errors.username}</p>
                    )}
                </div>

                <div className="mb-6">
                    <label className="block mb-2 font-medium">Password</label>

                  
                    <div className="relative">
                        <input type={showPassword ? "text" : "password"} name="password" value={formik.values.password} onChange={formik.handleChange} onBlur={formik.handleBlur} placeholder="Enter Password" className="w-full border rounded-md px-3 py-2 pr-10"/>

                        <button
                            type="button" onClick={() => setShowPassword((prev) => !prev)} aria-label={showPassword ? "Hide password" : "Show password"} className="absolute inset-y-0 right-3 flex items-center text-gray-500 hover:text-gray-700" >
                            {showPassword ? <FaEyeSlash /> : <FaEye />}
                        </button>
                    </div>

                    {formik.touched.password && formik.errors.password && (
                        <p className="text-red-600 text-sm mt-1">{formik.errors.password}</p>
                    )}
                </div>

                <button
                    type="submit" disabled={formik.isSubmitting} className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 disabled:opacity-50" >
                    {formik.isSubmitting ? "Logging in..." : "Login"}
                </button>

                <div className="mb-4">
                    <button
                        type="button" onClick={() => navigate("/forgot-username")} className="text-blue-600 hover:underline mr-4">
                        Forgot Username?
                    </button>

                    <button
                        type="button" onClick={() => navigate("/forgot-password")} className="text-blue-600 hover:underline">
                        Forgot Password?
                    </button>
                </div>

                <div className="text-center mt-5 text-sm">
                    <span>Don't have an account?</span>
                    <button type="button" onClick={() => navigate("/register")} className="ml-1 text-blue-600 font-medium hover:underline">
                        Register
                    </button>
                </div>
            </form>
        </div>
    );
}

export default Login;