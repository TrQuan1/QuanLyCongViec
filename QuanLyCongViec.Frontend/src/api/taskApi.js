import axiosClient from "./axiosClient";

export const taskApi = {
    getAll: () => axiosClient.get('/Tasks'),
    create: (data) => axiosClient.post('/Tasks', data),
    update: (id, data) => axiosClient.put(`/Tasks/${id}`, data),
    delete: (id) => axiosClient.delete(`/Tasks/${id}`),
    updateProgress: (data) => axiosClient.post('/Tasks/UpdateProgress', data),
    approve: (id, adminId) => axiosClient.patch(`/Tasks/${id}/approve?adminId=${adminId}`),
    reject: (id, adminId) => axiosClient.patch(`/Tasks/${id}/reject?adminId=${adminId}`),
};