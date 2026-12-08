import { createContext, useCallback, useContext, useMemo, useReducer, useRef } from "react";
import { createPortal } from "react-dom";
import { FaCheckCircle, FaTimesCircle, FaExclamationTriangle, FaInfoCircle, FaTimes } from "react-icons/fa";

const ToastContext = createContext(null);

const TOAST_STYLES = {
    success: { Icon: FaCheckCircle, title: "Success", iconColor: "text-green-500", border: "border-green-500", bar: "bg-green-500" },
    error:   { Icon: FaTimesCircle, title: "Error", iconColor: "text-red-500", border: "border-red-500", bar: "bg-red-500" },
    warning: { Icon: FaExclamationTriangle, title: "Warning", iconColor: "text-amber-500", border: "border-amber-500", bar: "bg-amber-500" },
    info:    { Icon: FaInfoCircle, title: "Info", iconColor: "text-blue-500", border: "border-blue-500", bar: "bg-blue-500" },
};

function toastReducer(state, action) {
    switch (action.type) {
        case "ADD":
            return [...state, action.toast].slice(-5);     
        case "REMOVE":
            return state.filter((t) => t.id !== action.id);
        default:
            return state;
    }
}

function Toast({ toast, onClose }) {
    const { Icon, title, iconColor, border, bar } = TOAST_STYLES[toast.type];
    return (
        <div
            role="status" className={`toast-item relative overflow-hidden flex items-start gap-3 bg-white border-l-4 ${border} rounded-lg shadow-lg p-4 pr-10`}
        >
            <Icon className={`${iconColor} text-2xl shrink-0 mt-0.5`} />
            <div className="flex-1">
                <p className="font-semibold text-slate-800">{title}</p>
                <p className="text-sm text-slate-600 mt-0.5">{toast.message}</p>
            </div>

            <button
                type="button" onClick={() => onClose(toast.id)} aria-label="Close" className="absolute top-3 right-3 text-slate-400 hover:text-slate-700">
                <FaTimes />
            </button>

            <span
                className={`toast-progress absolute bottom-0 left-0 h-1 ${bar}`}
                style={{ animationDuration: `${toast.duration}ms` }}
                onAnimationEnd={() => onClose(toast.id)}/>
        </div>
    );
}

function ToastContainer({ toasts, onClose }) {
    return createPortal(
        <div
            aria-live="polite"
            className="fixed top-4 right-4 flex flex-col gap-3 w-80 sm:w-96"
            style={{ zIndex: 9999 }}>
            {toasts.map((t) => (<Toast key={t.id} toast={t} onClose={onClose} />))}
        </div>,
        document.body
    );
}

export function ToastProvider({ children }) {
    const [toasts, dispatch] = useReducer(toastReducer, []);
    const idRef = useRef(0);   
    const remove = useCallback((id) => dispatch({ type: "REMOVE", id }), []);
    const show = useCallback((type, message, duration = 4000) => { idRef.current += 1;
        dispatch({ type: "ADD", toast: { id: idRef.current, type, message, duration } });
    }, []);

    const toast = useMemo(
        () => ({
            success: (message, duration) => show("success", message, duration),
            error:   (message, duration) => show("error", message, duration),
            warning: (message, duration) => show("warning", message, duration),
            info:    (message, duration) => show("info", message, duration),
            remove,
        }),
        [show, remove]
    );

    return (
        <ToastContext.Provider value={toast}>
            {children}
            <ToastContainer toasts={toasts} onClose={remove} />
        </ToastContext.Provider>
    );
}

export function useToast() {
    const ctx = useContext(ToastContext);
    if (!ctx) throw new Error("useToast must be used inside <ToastProvider>");
    return ctx;
}