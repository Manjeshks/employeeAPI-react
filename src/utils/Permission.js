
const rolePermissions = {
    Admin: [
        "viewEmployees",
        "addEmployee",
        "editEmployee",
        "deleteEmployee"
    ],

    HR: [
        "viewEmployees",
        "addEmployee",
        "editEmployee"
    ],

    Employee: [
        "viewEmployees"
    ]
};

export function hasPermission(role, permission) {
    return rolePermissions[role]?.includes(permission) ?? false;
}

export default rolePermissions;
