import React, { useEffect, useState } from 'react';
import { userApi } from '../../api/userApi'; // Dùng API User
import styles from '../Modal.module.css';    // Dùng CSS chung

const EmployeeListModal = ({ unit, onClose }) => {
    const [employees, setEmployees] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchEmployees = async () => {
            try {
                // 1. Lấy tất cả nhân viên
                const res = await userApi.getAll();
                // 2. Lọc ra những người thuộc phòng ban này (so sánh unitId)
                const filtered = res.data.filter(u => u.unitId === unit.id);
                setEmployees(filtered);
            } catch (err) {
                console.error("Lỗi tải nhân viên:", err);
            } finally {
                setLoading(false);
            }
        };

        if (unit) {
            fetchEmployees();
        }
    }, [unit]);

    return (
        <div className={styles.overlay}>
            <div className={styles.modal} style={{ width: '600px' }}> {/* Modal rộng hơn chút */}
                <h3 className={styles.title}>
                    DANH SÁCH NHÂN SỰ: <span style={{color: '#3498db'}}>{unit?.unitName}</span>
                </h3>

                <div style={{ maxHeight: '400px', overflowY: 'auto' }}>
                    {loading ? (
                        <p style={{textAlign: 'center'}}>⏳ Đang tải dữ liệu...</p>
                    ) : employees.length > 0 ? (
                        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '14px' }}>
                            <thead>
                                <tr style={{ backgroundColor: '#f8f9fa', borderBottom: '2px solid #eee', textAlign: 'left' }}>
                                    <th style={{ padding: '10px' }}>Họ và tên</th>
                                    <th style={{ padding: '10px' }}>Tài khoản</th>
                                    <th style={{ padding: '10px' }}>Vai trò</th>
                                </tr>
                            </thead>
                            <tbody>
                                {employees.map((emp, index) => (
                                    <tr key={emp.id} style={{ borderBottom: '1px solid #eee' }}>
                                        <td style={{ padding: '10px', fontWeight: 'bold', color: '#2c3e50' }}>
                                            {emp.fullName}
                                        </td>
                                        <td style={{ padding: '10px', color: '#7f8c8d' }}>
                                            @{emp.userName}
                                        </td>
                                        <td style={{ padding: '10px' }}>
                                            <span style={{
                                                padding: '4px 8px',
                                                borderRadius: '4px',
                                                backgroundColor: emp.role === 'Admin' ? '#e74c3c' : '#3498db',
                                                color: '#fff',
                                                fontSize: '11px'
                                            }}>
                                                {emp.role}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    ) : (
                        <div style={{ textAlign: 'center', color: '#95a5a6', padding: '30px' }}>
                            <p>🚫 Chưa có nhân viên nào trong phòng này.</p>
                        </div>
                    )}
                </div>

                <div className={styles.actions} style={{ marginTop: '20px' }}>
                    <button onClick={onClose} className={styles.btnCancel} style={{ flex: 'none', width: '100%' }}>
                        Đóng
                    </button>
                </div>
            </div>
        </div>
    );
};

export default EmployeeListModal;