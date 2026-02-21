import React, { useState, useEffect } from 'react';
import { unitApi } from '../../api/unitApi'; // Dùng API riêng
import styles from '../Modal.module.css';    // Dùng CSS chung

const CreateUnitModal = ({ onClose, onRefresh, editingData }) => {
  const [unitData, setUnitData] = useState({ 
    id: 0, 
    unitName: '', 
    manager: '', 
    description: '' 
  });

  // Load dữ liệu cũ nếu là chế độ Sửa
  useEffect(() => {
    if (editingData) {
      setUnitData(editingData);
    }
  }, [editingData]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingData) {
        // Cập nhật
        await unitApi.update(unitData.id, unitData);
        alert("Cập nhật thành công!");
      } else {
        // Thêm mới
        await unitApi.create(unitData);
        alert("Thêm mới thành công!");
      }
      onRefresh();
      onClose();
    } catch (err) {
      alert("Lỗi: " + (err.response?.data || err.message));
    }
  };

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <h3 className={styles.title}>
          {editingData ? "CẬP NHẬT PHÒNG BAN" : "THÊM PHÒNG BAN MỚI"}
        </h3>
        
        <form onSubmit={handleSubmit}>
          <div className={styles.formGroup}>
            <label className={styles.label}>Tên phòng ban (*)</label>
            <input 
              className={styles.input} 
              placeholder="Ví dụ: Phòng Kế Toán" 
              required 
              value={unitData.unitName}
              onChange={e => setUnitData({...unitData, unitName: e.target.value})}
            />
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>Trưởng phòng</label>
            <input 
              className={styles.input} 
              placeholder="Tên trưởng phòng"
              value={unitData.manager}
              onChange={e => setUnitData({...unitData, manager: e.target.value})} 
            />
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>Mô tả</label>
            <textarea 
              className={`${styles.textarea} ${styles.input}`} 
              value={unitData.description}
              onChange={e => setUnitData({...unitData, description: e.target.value})} 
            />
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

export default CreateUnitModal;