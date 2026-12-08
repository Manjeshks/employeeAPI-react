import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { forgotUsername } from "../services/userService";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useToast } from "../context/ToastContext";

function ForgotUsername() {
    const [username, setUsername] = useState("");
    const toast = useToast();
    const navigate = useNavigate();

    const formik = useFormik({
        initialValues: {
            email: "",
        },

        validationSchema: Yup.object({
            email: Yup.string()
                .trim()
                .email("Please enter a valid email")
                .required("Please enter Email"),
        }),

        onSubmit: async (values, { setStatus }) => {
            setStatus("");
            setUsername("");

            try {
                const result = await forgotUsername(values.email.trim());
                setUsername(result.username);
            } catch (error) {
                if (error.response?.status === 404) {
                    toast.error("Email not found. Please check your registered email.");
                } else if (error.response?.status === 400) {
                    toast.error("Please enter a valid email.");
                } else {
                    toast.error("Something went wrong. Please try again.");
                }
            }
        },
    });

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-700 via-blue-600 to-indigo-800 flex items-center justify-center px-4">
            <div className="w-full max-w-md">

                <div className="text-center text-white mb-6">
                    <h1 className="text-3xl font-bold">Employee Management</h1>
                    <p className="mt-2 text-blue-100">Recover your username</p>
                </div>

                <form
                    onSubmit={formik.handleSubmit}
                    className="bg-white rounded-2xl shadow-2xl p-8"
                >
                    <h2 className="text-2xl font-bold text-gray-800 text-center mb-4">
                        Forgot Username?
                    </h2>

                    <p className="text-gray-600 text-center mb-6">
                        Enter your registered email address.
                    </p>

                    {/* Server error (404 / 400 / other) */}
                    {formik.status && (
                        <div className="mb-4 p-2 rounded-md bg-red-100 text-red-700 text-sm">
                            {formik.status}
                        </div>
                    )}

                    <div className="mb-5">
                        <label className="block mb-2 font-medium text-gray-700">
                            Email
                        </label>

                        <input
                            type="email"
                            name="email"
                            value={formik.values.email}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            placeholder="Enter registered email"
                            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                        {formik.touched.email && formik.errors.email && (
                            <p className="text-red-600 text-sm mt-1">
                                {formik.errors.email}
                            </p>
                        )}
                    </div>

                    <button
                        type="submit"
                        disabled={formik.isSubmitting}
                        className="w-full bg-blue-600 text-white py-2.5 rounded-lg font-medium hover:bg-blue-700 disabled:opacity-60"
                    >
                        {formik.isSubmitting ? "Checking..." : "Find Username"}
                    </button>

                    {username && (
                        <div className="mt-5 rounded-lg bg-green-50 border border-green-200 p-4 text-center">
                            <p className="text-sm text-green-700">Your username is</p>
                            <p className="mt-1 text-xl font-bold text-green-800">
                                {username}
                            </p>
                        </div>
                    )}

                    <div className="text-center mt-5 text-sm">
                        <span>Remember your username?</span>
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

export default ForgotUsername;