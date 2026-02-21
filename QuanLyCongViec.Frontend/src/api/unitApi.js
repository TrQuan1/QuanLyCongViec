import axiosClient from "./axiosClient";

export const unitApi = {
    getAll: () => axiosClient.get('/Units'),
    create: (data) => axiosClient.post('/Units', data),
    update: (id, data) => axiosClient.put(`/Units/${id}`, data),
    delete: (id) => axiosClient.delete(`/Units/${id}`),
};