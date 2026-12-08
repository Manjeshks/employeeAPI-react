import React from "react";
import { FaEdit, FaTrash, FaUserCheck } from "react-icons/fa";

function EmployeeRow({employee,onEdit, onDelete, canEdit, canDelete, onSelect}) {
    return (
        <tr className="border-b border-slate-100 hover:bg-slate-50 transition">
            <td className="px-6 py-4 text-slate-600">
                #{employee.id}
            </td>
            <td className="px-6 py-4">
                <div className="font-semibold text-slate-800">
                    {employee.name}
                </div>
            </td>
            <td className="px-6 py-4 text-slate-600">
                {employee.email}
            </td>
            <td className="px-6 py-4">
                <span className="inline-flex px-3 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-700">
                    {employee.department}
                </span>
            </td>
            <td className="px-6 py-4 font-medium text-slate-700">
                ₹ {employee.salary.toLocaleString()}
            </td>
            <td className="px-6 py-4">
                <div className="flex justify-center gap-3">
                    {canEdit && (
                        <button
                            onClick={() => onEdit(employee.id)} className="p-2 rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-100 transition" title="Edit Employee">
                            <FaEdit />
                        </button>
                    )}
                    {canDelete && (
                        <button
                            onClick={() => onDelete(employee.id)} className="p-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 transition" title="Delete Employee">
                            <FaTrash />
                        </button>
                    )}
                    <button
                        onClick={() => onSelect(employee.id)} className="p-2 rounded-lg bg-green-50 text-green-600 hover:bg-green-100 transition" title="Select Employee">
                        <FaUserCheck />
                    </button>
                </div>
            </td>
        </tr>
    );
}

export default React.memo(EmployeeRow);
