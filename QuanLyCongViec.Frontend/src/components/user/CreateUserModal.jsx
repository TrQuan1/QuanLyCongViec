import React, { useState, useEffect } from 'react';
import { userApi } from '../../api/userApi';
import { unitApi } from '../../api/unitApi';
import styles from '../Modal.module.css'; // Vẫn là file CSS thần thánh đó

const CreateUserModal = ({ onClose, onRefresh, editingData }) => {
  const [userData, setUserData] = useState({ 
    id: 0, 
    userName: '', 
    passwordHash: '', 
    fullName: '', 
    role: 'Employee', 
    unitId: 1 
  });
  const [units, setUnits] = useState([]);

  useEffect(() => {
    // 1. Tải danh sách phòng ban để hiện vào dropdown
    const fetchUnits = async () => {
      try {
        const res = await unitApi.getAll();
        setUnits(res.data);
        // Nếu thêm mới thì mặc định chọn phòng đầu tiên
        if (!editingData && res.data.length > 0) {
          setUserData(prev => ({ ...prev, unitId: res.data[0].id }));
        }
      } catch (err) { console.error("Lỗi tải units:", err); }
    };
    fetchUnits();

    // 2. Nếu đang Sửa -> điền dữ liệu cũ
    if (editingData) {
      setUserData({
        ...editingData,
        passwordHash: '', // Reset mật khẩu
        userName: editingData.userName || editingData.username
      });
    }
  }, [editingData]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingData) {
        await userApi.update(userData.id, userData);
        alert("Cập nhật thành công!");
      } else {
        await userApi.create(userData);
        alert("Thêm mới thành công!");
      }
      onRefresh();
      onClose();
    } catch (err) { 
      alert("Lỗi xử lý! Có thể trùng tên đăng nhập."); 
    }
  };

  return (
    <div className={styles.overlay}>
      <div className={styles.modal} style={{width: '500px'}}> {/* Modal này rộng hơn chút */}
        <h3 className={styles.title}>
          {editingData ? "CẬP NHẬT NHÂN SỰ" : "THÊM NHÂN SỰ MỚI"}
        </h3>
        
        <form onSubmit={handleSubmit}>
          {/* Hàng 1: Tài khoản & Mật khẩu */}
          <div style={{ display: 'flex', gap: '15px' }}>
            <div className={styles.formGroup} style={{ flex: 1 }}>
              <label className={styles.label}>Tài khoản (*)</label>
              <input 
                className={styles.input} 
                required 
                value={userData.userName} 
                placeholder="VD: quantruong"
                onChange={e => setUserData({...userData, userName: e.target.value})} 
              />
            </div>
            <div className={styles.formGroup} style={{ flex: 1 }}>
              <label className={styles.label}>Mật khẩu {editingData && "(để trống nếu ko đổi)"}</label>
              <input 
                type="password"
                className={styles.input} 
                placeholder="******" 
                required={!editingData} 
                onChange={e => setUserData({...userData, passwordHash: e.target.value})}
              />
            </div>
          </div>

          {/* Hàng 2: Họ tên */}
          <div className={styles.formGroup}>
            <label className={styles.label}>Họ và tên (*)</label>
            <input 
              className={styles.input} 
              required 
              value={userData.fullName} 
              placeholder="VD: Trương Anh Quân"
              onChange={e => setUserData({...userData, fullName: e.target.value})} 
            />
          </div>

          {/* Hàng 3: Chọn Phòng Ban */}
          <div className={styles.formGroup}>
            <label className={styles.label}>Thuộc phòng ban (*)</label>
            <select 
              className={styles.input} // Dùng class input cho select luôn
              value={userData.unitId}
              onChange={e => setUserData({...userData, unitId: parseInt(e.target.value)})}
            >
              {units.map(u => <option key={u.id} value={u.id}>{u.unitName}</option>)}
            </select>
          </div>

          <div className={styles.actions}>
            <button type="submit" className={styles.btnSave}>
                {editingData ? "Cập nhật" : "Lưu lại"}
            </button>
            <button type="button" onClick={onClose} className={styles.btnCancel}>Hủy bỏ</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateUserModal;