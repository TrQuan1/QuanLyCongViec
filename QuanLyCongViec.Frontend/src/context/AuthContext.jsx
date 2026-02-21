import React, { createContext, useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    // Chúng ta không dùng useNavigate ở đây vì AuthProvider bao quanh Router
    // Việc chuyển trang sẽ xử lý ở component Login hoặc Hook

    // 1. Khi load trang -> Check LocalStorage
    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
        setLoading(false);
    }, []);

    // 2. Hàm Login (Lưu vào state + localStorage)
    const login = (userData, token) => {
        localStorage.setItem('user', JSON.stringify(userData));
        localStorage.setItem('token', token);
        setUser(userData);
    };

    // 3. Hàm Logout (Xóa sạch)
    const logout = () => {
        localStorage.removeItem('user');
        localStorage.removeItem('token');
        setUser(null);
        // Có thể window.location.reload() nếu muốn reset sạch sẽ app
    };

    // 4. Tính toán quyền Admin tiện lợi
    // Lưu ý logic: lấy Role hoặc role, so sánh chữ thường
    const rawRole = user?.Role || user?.role || '';
    const isAdmin = rawRole.toLowerCase() === 'admin';

    const value = {
        user,
        isAdmin,
        login,
        logout,
        loading
    };

    return (
        <AuthContext.Provider value={value}>
            {!loading && children}
        </AuthContext.Provider>
    );
};

// Hook nhỏ để dùng nhanh ở các trang khác
export const useAuth = () => {
    return useContext(AuthContext);
};