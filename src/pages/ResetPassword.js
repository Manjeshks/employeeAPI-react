import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import * as Yup from "yup";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { resetPassword } from "../services/userService";

function ResetPassword() {
    const navigate = useNavigate();
    const location = useLocation();

    const email = location.state?.email;

    const [showNewPassword, setShowNewPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    useEffect(() => {
        if (!email) {
            navigate("/forgot-password", { replace: true });
        }
    }, [email, navigate]);

    const formik = useFormik({
        initialValues: {
            newPassword: "",
            confirmPassword: "",
        },

        validationSchema: Yup.object({
            newPassword: Yup.string().required("Please enter new password"),
            confirmPassword: Yup.string()
                .required("Please confirm your password")
                .oneOf(
                    [Yup.ref("newPassword")],
                    "New password and confirm password do not match"
                ),
        }),

        onSubmit: async (values, { setStatus }) => {
            setStatus("");

            try {
                const result = await resetPassword(
                    email,
                    values.newPassword,
                    values.confirmPassword
                );
                console.log("Reset password response:", result);

                navigate("/login");
            } catch (error) {
                console.error("Reset password failed:", error);

                if (error.response?.status === 400) {
                    setStatus(error.response.data);
                } else if (error.response?.status === 404) {
                    setStatus("Email not found.");
                } else {
                    setStatus("Something went wrong. Please try again.");
                }
            }
        },
    });

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-700 via-blue-600 to-indigo-800 flex items-center justify-center px-4">
            <div className="w-full max-w-md">

                {/* Header */}
                <div className="text-center text-white mb-6">
                    <h1 className="text-3xl font-bold">Employee Management</h1>
                    <p className="mt-2 text-blue-100">Create your new password</p>
                </div>

                {/* Card */}
                <form
                    onSubmit={formik.handleSubmit}
                    noValidate
                    className="bg-white rounded-2xl shadow-2xl p-8"
                >
                    <h2 className="text-2xl font-bold text-gray-800 text-center mb-6">
                        Reset Password
                    </h2>

                    {/* Server error (400 / 404 / other) */}
                    {formik.status && (
                        <div className="mb-4 p-2 rounded-md bg-red-100 text-red-700 text-sm">
                            {formik.status}
                        </div>
                    )}

                    {/* Email */}
                    <div className="mb-5">
                        <label className="block mb-2 font-medium text-gray-700">
                            Email
                        </label>

                        <input
                            type="email"
                            value={email || ""}
                            readOnly
                            className="w-full border border-gray-300
                                       rounded-lg px-4 py-2
                                       bg-gray-100 text-gray-600"
                        />
                    </div>

                    {/* New Password */}
                    <div className="mb-5">
                        <label className="block mb-2 font-medium text-gray-700">
                            New Password
                        </label>

                        <div className="relative">
                            <input
                                type={showNewPassword ? "text" : "password"} name="newPassword" value={formik.values.newPassword}
                                onChange={formik.handleChange} onBlur={formik.handleBlur} placeholder="Enter new password"
                                className="w-full border border-gray-300 rounded-lg px-4 py-2 pr-10 focus:outline-none focus:ring-2 focus:ring-blue-500"/>
                            <button type="button" onClick={() => setShowNewPassword((prev) => !prev)} aria-label={showNewPassword ? "Hide new password" : "Show new password"} className="absolute inset-y-0 right-3 flex items-center    text-gray-500 hover:text-gray-700">
                                {showNewPassword ? <FaEyeSlash /> : <FaEye />}
                            </button>
                        </div>

                        {formik.touched.newPassword && formik.errors.newPassword && (
                            <p className="text-red-600 text-sm mt-1">
                                {formik.errors.newPassword}
                            </p>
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
                                placeholder="Confirm new password"
                                className="w-full border border-gray-300
                                           rounded-lg px-4 py-2 pr-10
                                           focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                            <button
                                type="button"
                                onClick={() => setShowConfirmPassword((prev) => !prev)}
                                aria-label={
                                    showConfirmPassword
                                        ? "Hide confirm password"
                                        : "Show confirm password"
                                }
                                className="absolute inset-y-0 right-3 flex items-center
                                           text-gray-500 hover:text-gray-700"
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

                    {/* Reset Button */}
                    <button
                        type="submit"
                        disabled={formik.isSubmitting}
                        className="w-full bg-blue-600 text-white py-2.5
                                   rounded-lg font-medium hover:bg-blue-700
                                   disabled:opacity-60"
                    >
                        {formik.isSubmitting ? "Resetting..." : "Reset Password"}
                    </button>

                    {/* Login */}
                    <div className="text-center mt-5 text-sm">
                        <span>Remember your password?</span>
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

export default ResetPassword;