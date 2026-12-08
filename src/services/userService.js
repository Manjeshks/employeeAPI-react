import axios from "axios";

//Base URL of Web API
const API_URL = "https://localhost:7073/api/User";

//Used to send registration details from React to the API.
export const registerUser = async (username, email, password) => {
    const response = await axios.post(`${API_URL}/register`, {
        username: username,
        email: email,
        password: password
    });
    return response.data;
}

// Used to send login details from react to the API.
export const loginUser = async (username, password) => {
    const response = await axios.post(`${API_URL}/login`, 
        {
            username: username,
            password: password
        });
    return response.data;
}

// Validate forgot-password API otp
export const forgotPassword = async (email) => {
    const response = await axios.post(`${API_URL}/forgot-password`,null,
        {
            params: {
                email: email
            }
        });
    return response.data;
};

//Verify OTP
export const verifyOtp = async (email, otp) => {
    const response = await axios.post(`${API_URL}/verify-otp`, null, 
        {
            params: {
                email: email,
                otp: otp
            }
        });
    return response.data;
};

//Password reset API
export const resetPassword = async (
    email,
    newPassword,
    confirmPassword) => {
    const response = await axios.post(`${API_URL}/reset-password`,
        {
            email: email,
            newPassword: newPassword,
            confirmPassword: confirmPassword
        }
    );

    return response.data;
};

//forgot username API
    export const forgotUsername = async (email) => {
        const response = await axios.post(
            `${API_URL}/forgot-username`,
            null,
            {
                params: { email: email }
            }
        );
    
        return response.data;
    };