// import React from  "react";
// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { forgotPassword } from "../services/userService";

// function ForgotPassword(){
//     const[email, setEmail] = useState("");
//     const navigate = useNavigate();

//     const handleSendOTP = async () => {

//         if (!email) {
//             alert("Please enter your email");
//             return;
//         }
    
//         try {

//             const result = await forgotPassword(email);
    
//             console.log("Forgot password response:", result);
    
//             alert("OTP generated successfully");
    
//             navigate("/verify-otp", {
//                 state: {
//                     email: email
//                 }
//             });
    
//         } catch (error) {
    
//             console.error("Forgot password failed:", error);
    
//             if (error.response?.status === 404) {
    
//                 alert("Email not found. Please check your registered email.");
    
//             } else {
    
//                 alert("Something went wrong. Please try again.");
    
//             }
//         }
//     };
//     return(
//         <div className="min-h-screen bg-gradient-to-br from-blue-200 via-blue-500 to-indigo-600 flex items-center justify-center px-4">

//             <div className="w-full max-w-md">

//                 {/* Heading */}
//                 <div className="text-center text-white mb-6">

//                     <h1 className="text-3xl font-bold">
//                         Employee Management
//                     </h1>

//                     <p className="mt-2 text-blue-100">
//                         Reset your password
//                     </p>

//                 </div>

//                 {/* Card */}
//                 <div className="bg-white rounded-2xl shadow-2xl p-8">

//                     <h2 className="text-2xl font-bold text-gray-800 text-center mb-6">
//                         Forgot Password
//                     </h2>

//                     <p className="text-gray-600 text-center mb-6">
//                         Enter your registered email address.
//                     </p>

//                     {/* Email */}
//                     <div className="mb-5">

//                         <label className="block mb-2 font-medium text-gray-700">
//                             Email
//                         </label>

//                         <input
//                             type="email"
//                             value={email}
//                             onChange={(e) => setEmail(e.target.value)}
//                             placeholder="Enter registered email"
//                             className="w-full border border-gray-300 rounded-lg px-4 py-2
//                                        focus:outline-none focus:ring-2 focus:ring-blue-500"
//                         />

//                     </div>

//                     {/* Send OTP */}
//                     <button
//                         onClick={handleSendOTP}
//                         className="w-full bg-blue-600 text-white py-2.5
//                                    rounded-lg font-medium hover:bg-blue-700"
//                     >
//                         Send OTP
//                     </button>

//                     {/* Back to Login */}
//                     <div className="text-center mt-5 text-sm">

//                         <span>Remember your password?</span>

//                         <button
//                             onClick={() => navigate("/login")}
//                             className="ml-1 text-blue-600 font-medium hover:underline"
//                         >
//                             Login
//                         </button>

//                     </div>

//                 </div>

//             </div>

//         </div>
//     );
// }

// export default ForgotPassword;

import { useNavigate } from "react-router-dom";
import { Formik, useFormik } from "formik";
import * as Yup from "yup";
import { forgotPassword } from "../services/userService";

function ForgotPassword(){
    const navigate = useNavigate();

    const formik = useFormik({
        initialValues: {
            email: "",
        },

        validationSchema: Yup.object({
            email: Yup.string().trim().email("Please enter valid email").required("Please enter email"),
        }),

        onSubmit: async (values, { setStatus }) => {
            setStatus("");

            try{
                const email = values.email.trim();
                const result = await forgotPassword(email);
                console.log("Forgot password response", result);

                //OTP generates
                navigate("/verify-otp",{
                    state: { email: email }
                });
            } catch(error) {
                console.log("forgot password failed:", error);

                if(error.response?.status === 404) {
                    setStatus("Email not found. please check entered email");
                } else {
                    setStatus("Something went wrong. please try again");
                }
            }            
        }
    });

    return(
        <div className="min-h-screen bg-gradient-to-br from-blue-200 via-blue-500 to-indigo-600 flex items-center justify-center px-4">
            <div className="w-full max-w-md">
                {/* Heading */}
                <div className="text-center text-white mb-6">
                    <h1 className="text-3xl font-bold">Employee Management</h1>
                    <p className="mt-2 text-blue-100">Reset your password</p>
                </div>

            {/* Card */}
            <form onSubmit={formik.handleSubmit} noValidate className="bg-white rounded-2xl shadow-2xl p-8">
            <h2 className="text-2xl font-bold text-gray-800 text-center mb-6">
                        Forgot Password
                    </h2>

                    <p className="text-gray-600 text-center mb-6">
                        Enter your registered email address.
                    </p>

                    {/* Server error (404 / other) */}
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

                        <input type="email" name="email" value={formik.values.email} onChange={formik.handleChange} 
                        onBlur={formik.handleBlur}   placeholder="Enter registered email"
                        className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500" />
                        {formik.touched.email && formik.errors.email && (
                            <p className="text-red-600 text-sm mt-1">
                                {formik.errors.email}
                            </p>
                        )}
                    </div>

                    {/* Send OTP */}
                    <button type="submit" disabled={formik.isSubmitting} className="w-full bg-blue-600 text-white py-2.5
                    rounded-lg font-medium hover:bg-blue-700 disabled:opacity-60">
                        {formik.isSubmitting ? "Sending OTP..." : "Send OTP"}
                    </button>

                    {/* Back to login */}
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

export default ForgotPassword;