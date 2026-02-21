import axiosClient from "./axiosClient";

export const notificationApi = {
    getMyNotifications: (userId) => axiosClient.get(`/Notifications/${userId}`),
    markAsRead: (id) => axiosClient.patch(`/Notifications/${id}/read`),
    delete: (id) => axiosClient.delete(`/Notifications/${id}`),
};