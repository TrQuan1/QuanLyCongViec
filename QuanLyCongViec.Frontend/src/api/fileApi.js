import axiosClient from "./axiosClient";

export const fileApi = {
    upload: (formData) => axiosClient.post('/Files/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
    })
};