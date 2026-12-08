import { useCallback, useEffect, useReducer } from "react";
import {getEmployees, updateEmployee, deleteEmployee, addEmployees } from "../services/employeeService";

const initialState = { employees: [], loading: true, error: null };

function reducer(state, action) {
    switch (action.type) {
        case "fetch_start":
            return { ...state, loading: true, error: null };
        case "fetch_success":
            return { employees: action.payload, loading: false, error: null };
        case "fetch_error":
            return { ...state, loading: false, error: action.error };
        case "ADD":
            return { ...state, employees: [...state.employees, action.payload] };
        case "UPDATE":
            return {
                ...state,
                employees: state.employees.map((e) =>
                    e.id === action.payload.id ? action.payload : e
                ),
            };
        case "DELETE":
            return { ...state, employees: state.employees.filter((e) => e.id !== action.id) };
        default:
            return state;
    }
}

export default function useEmployees() {
    const [state, dispatch] = useReducer(reducer, initialState);

    useEffect(() => {
        let ignore = false;

        async function load() {
            dispatch({ type: "fetch_start" });          
            try {
                const data = await getEmployees();
                if (!ignore) dispatch({ type: "fetch_success", payload: data });
            } catch (err) {
                if (!ignore) dispatch({ type: "fetch_error", error: err.message });
            }
        }

        load();
        return () => { ignore = true; };
    }, []);

    const addEmployee = useCallback(async (employee) => {
        const created = await addEmployees(employee);
        dispatch({ type: "ADD", payload: created });
        return created;
    }, []);

    const saveEmployee = useCallback(async (employee) => {
        const updated = await updateEmployee(employee);
        
        dispatch({ type: "UPDATE", payload: updated || employee });
        return updated || employee;
    }, []);

    const removeEmployee = useCallback(async (id) => {
        await deleteEmployee(id);
        dispatch({ type: "DELETE", id });
    }, []);

    return { ...state, addEmployee, saveEmployee, removeEmployee };
}