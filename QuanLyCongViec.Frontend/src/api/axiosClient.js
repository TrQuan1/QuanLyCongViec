import axios from 'axios';

const axiosClient = axios.create({
    baseURL: 'http://localhost:5039/api', // Đổi port theo đúng máy bạn
    headers: {
        'Content-Type': 'application/json',
    },
});

// 1. Interceptor GỬI ĐI (Request): Tự động gắn Token vào mọi API
axiosClient.interceptors.request.use(async (config) => {
    const token = localStorage.getItem('token');
    if (token) {
        // Gắn token vào Header: Authorization: Bearer abcxyz...
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
}, (error) => {
    return Promise.reject(error);
});

// 2. Interceptor NHẬN VỀ (Response): Tự động xử lý lỗi 401
axiosClient.interceptors.response.use((response) => {
    // Nếu thành công thì trả về data
    return response;
}, (error) => {
    // Nếu lỗi
    if (error.response && error.response.status === 401) {
        console.warn("Token hết hạn hoặc không hợp lệ! Đang đăng xuất...");
        
        // Xóa sạch dữ liệu cũ
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        
        // Đá thẳng về trang Login
        window.location.href = '/login';
    }
    throw error;
});

export default axiosClient;