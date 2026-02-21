import React, { useEffect, useState } from 'react';
import axiosClient from '../../api/axiosClient';
import CreateUserModal from '../../components/user/CreateUserModal';
import styles from './User.module.css';

// Import các "trợ thủ" logic
import { useAuth } from '../../context/AuthContext';
import { useUserFilter } from '../../hooks/useUserFilter';

const UserPage = () => {
    // State chứa dữ liệu gốc từ API
    const [users, setUsers] = useState([]);
    const [units, setUnits] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingUser, setEditingUser] = useState(null);

    // GỌI CONTEXT (Lấy quyền Admin)
    const { isAdmin } = useAuth();

    // GỌI HOOK LOGIC (Lấy tính năng lọc)
    const { 
        filteredUsers, 
        searchTerm, setSearchTerm, 
        filterUnit, setFilterUnit 
    } = useUserFilter(users);

    // Hàm tải dữ liệu API
    const fetchData = async () => {
        try {
            const [resUsers, resUnits] = await Promise.all([
                axiosClient.get('/Users'),
                axiosClient.get('/Units')
            ]);
            setUsers(resUsers.data);
            setUnits(resUnits.data);
        } catch (err) { console.log(err); }
    };
    
    useEffect(() => { fetchData(); }, []);

    const handleDelete = async (id) => {
        if (window.confirm("Xóa nhân viên này?")) {
            try { 
                await axiosClient.delete(`/Users/${id}`); 
                fetchData(); 
            } 
            catch (err) { alert("Lỗi xóa! (Có thể bạn không đủ quyền)"); }
        }
    };

    return (
        <div className={styles.container}>
            {/* HEADER + TÌM KIẾM */}
            <div className={styles.header}>
                <h2 className={styles.title}>QUẢN LÝ NHÂN SỰ</h2>
                
                <div className={styles.controls}>
                    <input 
                        type="text" 
                        placeholder="🔍 Tìm tên, tài khoản..." 
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className={styles.searchInput}
                    />
                    
                    <select 
                        value={filterUnit} 
                        onChange={(e) => setFilterUnit(e.target.value)}
                        className={styles.searchSelect}
                    >
                        <option value="All">-- Tất cả phòng ban --</option>
                        {units.map(u => (
                            <option key={u.id} value={u.id}>{u.unitName}</option>
                        ))}
                    </select>

                    {isAdmin && (
                        <button 
                            onClick={() => { setEditingUser(null); setIsModalOpen(true); }} 
                            className={styles.btnCreate}
                        >
                            + Thêm nhân viên
                        </button>
                    )}
                </div>
            </div>

            {/* DANH SÁCH NHÂN VIÊN */}
            <div className={styles.grid}>
                {filteredUsers.length > 0 ? (
                    filteredUsers.map(user => (
                        <div key={user.id} className={styles.card}>
                            <div className={styles.userInfo}>
                                <div className={styles.avatar}>
                                    {(user.userName || "U").charAt(0).toUpperCase()}
                                </div>
                                <div>
                                    <h4 className={styles.userName}>{user.fullName}</h4>
                                    <span className={styles.userTag}>@{user.userName}</span>
                                </div>
                            </div>
                            
                            <div className={styles.infoBox}>
                                <div><b>Phòng:</b> {user.unit ? user.unit.unitName : "N/A"}</div>
                                <div><b>Vai trò:</b> {user.role === 'Admin' ? 'Quản trị viên' : 'Nhân viên'}</div>
                            </div>

                            {isAdmin && (
                                <div className={styles.actions}>
                                    <button 
                                        className={styles.btnEdit} 
                                        onClick={() => { setEditingUser(user); setIsModalOpen(true); }}
                                    >
                                        ✏️ Sửa
                                    </button>
                                    <button 
                                        className={styles.btnDelete} 
                                        onClick={() => handleDelete(user.id)}
                                    >
                                        🗑️ Xóa
                                    </button>
                                </div>
                            )}
                        </div>
                    ))
                ) : (
                    <div className={styles.noResults}>
                        Không tìm thấy nhân viên nào phù hợp.
                    </div>
                )}
            </div>
            
            {/* MODAL THÊM/SỬA */}
            {isModalOpen && (
                <CreateUserModal 
                    onClose={() => setIsModalOpen(false)} 
                    onRefresh={fetchData} 
                    editingData={editingUser} 
                />
            )}
        </div>
    );
};
export default UserPage;