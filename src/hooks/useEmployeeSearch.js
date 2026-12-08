import { useMemo, useState } from "react";
import useDebounce from "./useDebounce";

export default function useEmployeeSearch(employees) {
    const [searchText, setSearchText] = useState("");
    const debouncedText = useDebounce(searchText, 300);

    const filtered = useMemo(() => {
        const q = debouncedText.trim().toLowerCase();
        if (!q) return employees;
        return employees.filter(
            (e) => e.name?.toLowerCase().includes(q) || e.email?.toLowerCase().includes(q) || e.department?.toLowerCase().includes(q)
        );
    }, [employees, debouncedText]);

    return { searchText, setSearchText, filtered };
}