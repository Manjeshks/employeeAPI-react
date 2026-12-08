import { useAuth } from "../context/AuthContext";

function RoleSwitcher() {
    const { role, switchRole } = useAuth();
    const handleRoleChange = (e) => {
        switchRole(e.target.value);
    };

    return (
        <div className="flex items-center gap-3">
            <label className="text-sm font-medium text-slate-600">
                Test Role:
            </label>
            <select value={role} onChange={handleRoleChange} className="border border-slate-300 rounded-lg px-3 py-2 bg-white text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option value="Admin">Admin</option>
                <option value="HR">HR</option>
                <option value="Employee">Employee</option>
            </select>
        </div>
    );
}

export default RoleSwitcher;
