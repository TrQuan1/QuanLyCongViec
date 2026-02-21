import axiosClient from "./axiosClient";

export const userApi = {
    getAll: () => axiosClient.get('/Users'),
    create: (data) => axiosClient.post('/Users', data),
    update: (id, data) => axiosClient.put(`/Users/${id}`, data),
    delete: (id) => axiosClient.delete(`/Users/${id}`),
};