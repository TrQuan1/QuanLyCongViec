import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { login as loginApi } from "../../api/authApi"; // Hoặc đường dẫn tới hàm gọi API của bạn
import { useAuth } from '../../context/AuthContext'; // 1. IMPORT HOOK AUTH
import styles from "./Login.module.css";


const LoginPage = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();
    
    // 2. LẤY HÀM LOGIN TỪ CONTEXT
    const { login } = useAuth(); 

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            // Gọi API (Phần này giữ nguyên logic của bạn)
            const response = await loginApi(username, password);
            
            // Xử lý dữ liệu trả về (Data đôi khi nằm trong response.data)
            const data = response.data ? response.data : response;
            console.log("Dữ liệu Login nhận được:", data);

            // 3. QUAN TRỌNG: GỌI HÀM LOGIN CỦA CONTEXT
            // Context sẽ tự lo việc lưu LocalStorage và cập nhật State
            // Lưu ý: Log của bạn hiện chữ thường 'token', nên ta lấy data.token
            const token = data.token || data.Token; 
            
            if (token) {
                login(data, token); // Báo cho cả App biết là đã đăng nhập
                navigate('/dashboard'); // Giờ chuyển trang mới an toàn
            } else {
                alert("Lỗi: Không tìm thấy Token trong phản hồi!");
            }

        } catch (err) {
            console.error("Lỗi đăng nhập:", err);
            alert("Đăng nhập thất bại! Kiểm tra lại tài khoản/mật khẩu.");
        }
    };

    return (
        <div className={styles.container}>
            <div className={styles.card}>
                <h2 className={styles.title}>ĐĂNG NHẬP HỆ THỐNG</h2>
                <form onSubmit={handleLogin}>
                    <div className={styles.formGroup}>
                        <label>Tài khoản</label>
                        <input 
                            type="text" 
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            className={styles.input}
                            placeholder="Nhập tên đăng nhập..."
                            required
                        />
                    </div>
                    <div className={styles.formGroup}>
                        <label>Mật khẩu</label>
                        <input 
                            type="password" 
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className={styles.input}
                            placeholder="Nhập mật khẩu..."
                            required
                        />
                    </div>
                    <button type="submit" className={styles.button}>
                        Đăng nhập
                    </button>
                </form>
            </div>
        </div>
    );
};

export default LoginPage;