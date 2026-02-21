import React, { useState, useEffect } from 'react';
import { taskApi } from '../../api/taskApi';
import { userApi } from '../../api/userApi';
import styles from '../Modal.module.css';

// Thêm prop: editingData
const CreateTaskModal = ({ onClose, onRefresh, editingData }) => {
  const [taskData, setTaskData] = useState({ 
      title: '', description: '', deadline: '', 
      assigneeId: '', 
      createdBy: 1 
  });
  const [users, setUsers] = useState([]);

  // 1. Load User & Kiểm tra chế độ Sửa
  useEffect(() => {
      const initData = async () => {
          try {
              // Tải danh sách nhân viên
              const res = await userApi.getAll();
              setUsers(res.data);

              if (editingData) {
                  // --- CHẾ ĐỘ SỬA: Điền dữ liệu cũ ---
                  setTaskData({
                      title: editingData.title,
                      description: editingData.description,
                      // Cắt chuỗi để lấy yyyy-MM-dd cho input date
                      deadline: editingData.deadline.split('T')[0], 
                      assigneeId: editingData.assigneeId || (res.data[0]?.id),
                      createdBy: 1
                  });
              } else {
                  // --- CHẾ ĐỘ THÊM: Mặc định chọn người đầu tiên ---
                  if (res.data.length > 0) {
                      setTaskData(prev => ({ ...prev, assigneeId: res.data[0].id }));
                  }
              }
          } catch (err) { console.error(err); }
      };
      initData();
  }, [editingData]);

  const handleSubmit = async () => {
    try {
      if (!taskData.assigneeId) { alert("Chưa chọn người làm!"); return; }

      if (editingData) {
          // Gọi API Sửa
          await taskApi.update(editingData.id, taskData);
          alert("Cập nhật công việc thành công!");
      } else {
          // Gọi API Thêm
          await taskApi.create(taskData);
          alert("Giao việc mới thành công!");
      }
      
      onRefresh();
      onClose();
    } catch (error) { alert("Lỗi xử lý công việc!"); }
  };

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <h3 className={styles.title}>
            {editingData ? "CẬP NHẬT CÔNG VIỆC" : "GIAO VIỆC MỚI"}
        </h3>
        
        <div className={styles.formGroup}>
            <label className={styles.label}>Tiêu đề (*)</label>
            <input className={styles.input} type="text" value={taskData.title}
                onChange={e => setTaskData({...taskData, title: e.target.value})} />
        </div>

        <div className={styles.formGroup}>
            <label className={styles.label}>Người thực hiện (*)</label>
            <select className={styles.input} 
                value={taskData.assigneeId}
                onChange={e => setTaskData({...taskData, assigneeId: parseInt(e.target.value)})}
            >
                {users.map(u => (
                    <option key={u.id} value={u.id}>
                        {u.fullName} - {u.unit ? u.unit.unitName : ''}
                    </option>
                ))}
            </select>
        </div>

        <div className={styles.formGroup}>
            <label className={styles.label}>Mô tả</label>
            <textarea className={`${styles.textarea} ${styles.input}`} value={taskData.description}
                onChange={e => setTaskData({...taskData, description: e.target.value})} />
        </div>

        <div className={styles.formGroup}>
            <label className={styles.label}>Hạn chót</label>
            <input className={styles.input} type="date" value={taskData.deadline}
               onChange={e => setTaskData({...taskData, deadline: e.target.value})} />
        </div>

        <div className={styles.actions}>
          <button onClick={handleSubmit} className={styles.btnSave}>
              {editingData ? "Lưu thay đổi" : "Giao việc"}
          </button>
          <button onClick={onClose} className={styles.btnCancel}>Hủy</button>
        </div>
      </div>
    </div>
  );
};
export default CreateTaskModal;