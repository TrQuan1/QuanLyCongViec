import axiosClient from "./axiosClient";

// CHÚ Ý: Phải có chữ "export" ở đầu dòng
export const login = async (username, password) => {
    // Đường dẫn này phải khớp với API Backend của bạn (VD: /api/Auth/login)
    const url = '/Auth/login'; 
    return await axiosClient.post(url, { username, password });
};

// Nếu có hàm đăng ký thì cũng thêm export vào
export const register = async (data) => {
    const url = '/Auth/register';
    return await axiosClient.post(url, data);
};