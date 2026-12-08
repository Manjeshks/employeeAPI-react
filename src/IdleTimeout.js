import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "./context/AuthContext";
import { useToast } from "./context/ToastContext";

const IDLE_TIME = 10 * 60 * 1000;
const events = ["mousemove", "mousedown", "keydown", "scroll", "touchstart", "click"];

function IdelTimeout() {
    const navigate = useNavigate();
    const { isAuthenticated, logout } = useAuth();
    const toast = useToast();
    const timerRef = useRef(null);

    useEffect(() => {
        if (!isAuthenticated) return;   // nobody logged in = no timer

        const resetTimer = () => {
            clearTimeout(timerRef.current);
            timerRef.current = setTimeout(() => {
                logout();
                toast.warning("You were logged out because of inactivity.");
                navigate("/login");
            }, IDLE_TIME);
        };

        events.forEach((e) => window.addEventListener(e, resetTimer));
        resetTimer();

        return () => {
            clearTimeout(timerRef.current);
            events.forEach((e) => window.removeEventListener(e, resetTimer));
        };
    }, [isAuthenticated, logout, toast, navigate]);

    return null;
}

export default IdelTimeout;