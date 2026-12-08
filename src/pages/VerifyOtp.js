import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import * as Yup from "yup";
import { verifyOtp } from "../services/userService";

function VerifyOtp() {
    const navigate = useNavigate();
    const location = useLocation();

    const email = location.state?.email;

    // If the user opens this page directly, send them back to request an OTP
    useEffect(() => {
        if (!email) {
            navigate("/forgot-password", { replace: true });
        }
    }, [email, navigate]);

    const formik = useFormik({
        initialValues: {
            otp: "",
        },

        validationSchema: Yup.object({
            otp: Yup.string()
                .required("Please enter OTP")
                .matches(/^\d{6}$/, "Please enter a valid 6-digit OTP"),
        }),

        onSubmit: async (values, { setStatus }) => {
            setStatus("");

            try {
                const result = await verifyOtp(email, values.otp);
                console.log("OTP verification response:", result);

                navigate("/reset-password", {
                    state: { email: email },
                });
            } catch (error) {
                console.error("OTP verification failed:", error);

                if (error.response?.status === 400) {
                    setStatus(error.response.data);
                } else if (error.response?.status === 404) {
                    setStatus("Email not found. Please request OTP again.");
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
                    <p className="mt-2 text-blue-100">Verify your OTP</p>
                </div>

                {/* Card */}
                <form
                    onSubmit={formik.handleSubmit}
                    noValidate
                    className="bg-white rounded-2xl shadow-2xl p-8"
                >
                    <h2 className="text-2xl font-bold text-gray-800 text-center mb-4">
                        Verify OTP
                    </h2>

                    <p className="text-gray-600 text-center mb-6">
                        Enter the 6-digit OTP sent to
                        <br />
                        <span className="font-medium text-blue-600">{email}</span>
                    </p>

                    {/* Server error (400 / 404 / other) */}
                    {formik.status && (
                        <div className="mb-4 p-2 rounded-md bg-red-100 text-red-700 text-sm">
                            {formik.status}
                        </div>
                    )}

                    {/* OTP */}
                    <div className="mb-5">
                        <label className="block mb-2 font-medium text-gray-700">
                            OTP
                        </label>

                        <input
                            type="text"
                            name="otp"
                            value={formik.values.otp}
                            maxLength={6}
                            inputMode="numeric"
                            onChange={(e) => {
                                // Allow digits only
                                if (/^\d*$/.test(e.target.value)) {
                                    formik.handleChange(e);
                                }
                            }}
                            onBlur={formik.handleBlur}
                            placeholder="Enter 6-digit OTP"
                            className="w-full border border-gray-300 rounded-lg px-4 py-2
                                       text-center tracking-widest text-lg
                                       focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                        {formik.touched.otp && formik.errors.otp && (
                            <p className="text-red-600 text-sm mt-1">{formik.errors.otp}</p>
                        )}
                    </div>

                    {/* Verify button */}
                    <button
                        type="submit"
                        disabled={formik.isSubmitting}
                        className="w-full bg-blue-600 text-white py-2.5
                                   rounded-lg font-medium hover:bg-blue-700 disabled:opacity-60"
                    >
                        {formik.isSubmitting ? "Verifying..." : "Verify OTP"}
                    </button>

                    {/* Back */}
                    <div className="text-center mt-5 text-sm">
                        <span>Didn't receive OTP?</span>
                        <button
                            type="button"
                            onClick={() => navigate("/forgot-password")}
                            className="ml-1 text-blue-600 font-medium hover:underline"
                        >
                            Try Again
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default VerifyOtp;