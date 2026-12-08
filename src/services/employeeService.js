import api from "./api";
const API_URL = "/Employee"

export const getEmployees = async () => {
    const response = await api.get(API_URL);
    return response.data;
};

export const addEmployees = async (employee) => {const response = await api.post(API_URL, employee);
    return response.data;
};

export const getEmployee = async (id) => {const response = await api.get(`${API_URL}/${id}`);
    return response.data;
};

export const updateEmployee = async (employee) => {const response = await api.put(`${API_URL}/${employee.id}`,employee);
    return response.data;
};

export const deleteEmployee = async (id) => {await api.delete(`${API_URL}/${id}`);
};
