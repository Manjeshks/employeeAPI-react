
import { createContext, useCallback, useContext, useMemo, useReducer, useEffect} from "react";
import { isTokenExpired, getTokenExpiry} from "../utils/token";
import { useToast } from "./ToastContext";
import { setUnauthorizedHandler } from "../services/api";
import { hasPermission } from "../utils/Permission";

const AuthContext = createContext(null);
const initialState = {
    token: "",
    username: "",
    role: ""
};

function authReducer(state, action) {
    switch (action.type) {
        case "LOGIN":
            return {
                token: action.payload.token,
                username: action.payload.username,
                role: action.payload.role
            };
            case "SWITCH_ROLE":
            return {
                ...state,
                role: action.payload.role
            };
        case "LOGOUT":
        case "SESSION_EXPIRED":
            return initialState;
            
        default:
            return state;
    }
}

function initAuthState() {
    const token = localStorage.getItem("token");
    if (!token || isTokenExpired(token)) {
        localStorage.removeItem("token");
        localStorage.removeItem("username");
        localStorage.removeItem("role");
        return initialState;
    }
    return {
        token,
        username: localStorage.getItem("username") || "",
        role: localStorage.getItem("role") || ""
    };
}

export function AuthProvider({ children }) {
    const toast = useToast();
    const [session, dispatch] = useReducer(
        authReducer,
        undefined,
        initAuthState
    );

    const { token, username, role } = session;
    const login = useCallback((newToken, newUsername, newRole = "Admin") => {
        if (!newToken || isTokenExpired(newToken)) {
            throw new Error("Invalid or expired authentication token.");
        }
        localStorage.setItem("token", newToken);
        localStorage.setItem("username", newUsername);
        localStorage.setItem("role", newRole);
        dispatch({
            type: "LOGIN",
            payload: {
                token: newToken,
                username: newUsername,
                role: newRole
            }
        });
    }, []);

    
    const switchRole = useCallback((newRole) => {
    const allowedRoles = ["Admin", "HR", "Employee"];
    if (!allowedRoles.includes(newRole)) {
        throw new Error("Invalid role selected");
    }
    if (!localStorage.getItem("token")) {
        return;
    }
    localStorage.setItem("role", newRole);
    dispatch({
        type: "SWITCH_ROLE",
        payload: {
            role: newRole
        }
        });
    }, []);

    const logout = useCallback(() => {
        localStorage.removeItem("token");
        localStorage.removeItem("username");
        localStorage.removeItem("role");
        dispatch({ type: "LOGOUT" });
    }, []);

    const handleSessionExpired = useCallback(() => {
        if (!localStorage.getItem("token")) return;
        localStorage.removeItem("token");
        localStorage.removeItem("username");
        localStorage.removeItem("role");
        dispatch({ type: "SESSION_EXPIRED" });
        toast.warning("Your session has expired. Please login again.");
    }, [toast]);

    useEffect(() => {
        setUnauthorizedHandler(handleSessionExpired);
        return () => {
            setUnauthorizedHandler(null);
        };
    }, [handleSessionExpired]);

    useEffect(() => {
        if (!token) return;
        const expiresAt = getTokenExpiry(token);
        if (!expiresAt) {
            handleSessionExpired();
            return;
        }

        const remainingTime = expiresAt - Date.now();
        if (remainingTime <= 0) {
            handleSessionExpired();
            return;
        }

        const timer = setTimeout(handleSessionExpired, remainingTime);
        return () => clearTimeout(timer);
    }, [token, handleSessionExpired]);
    const value = useMemo(() => ({
        loggedInUsername: username,
        isAuthenticated: Boolean(token),
        role,
        hasPermission: (permission) =>
        hasPermission(role, permission),
        login,
        logout,
        switchRole
    }), [username, token, role, login, logout, switchRole]);

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error("useAuth must be used inside <AuthProvider>");
    }
    return context;
}
