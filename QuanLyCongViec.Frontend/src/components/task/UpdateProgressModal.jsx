import React, { useState } from 'react';
import { taskApi } from '../../api/taskApi';
import { fileApi } from '../../api/fileApi';
import styles from '../Modal.module.css'; // Import style chung

const UpdateProgressModal = ({ task, onClose, onRefresh }) => {
  const [percentage, setPercentage] = useState(task.percentComplete || 0);
  const [description, setDescription] = useState('');
  const [file, setFile] = useState(null);

  const handleSubmit = async () => {
    try {
      let fileUrl = "";
      
      // 1. Upload file nếu có (Dùng fileApi)
      if (file) {
        const formData = new FormData();
        formData.append('file', file);
        const uploadRes = await fileApi.upload(formData);
        fileUrl = uploadRes.data.filePath;
      }

      // 2. Cập nhật tiến độ (Dùng taskApi)
      await taskApi.updateProgress({
        taskId: task.id,
        percentage: parseInt(percentage),
        description: description + (fileUrl ? ` [Minh chứng: ${fileUrl}]` : ""),
        userId: 1 // TODO: Sau này thay bằng ID người đăng nhập từ Context
      });

      onRefresh();
      onClose();
    } catch (error) {
      console.error(error);
      alert("Lỗi cập nhật báo cáo!");
    }
  };

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <h3 className={styles.title}>CẬP NHẬT: {task.title}</h3>
        
        <div className={styles.formGroup}>
          <label className={styles.label}>Phần trăm hoàn thành (%):</label>
          <input 
            type="number" 
            className={styles.input}
            value={percentage} 
            onChange={e => setPercentage(e.target.value)} 
          />
        </div>
        
        <div className={styles.formGroup}>
          <label className={styles.label}>Nội dung báo cáo:</label>
          <textarea 
            className={`${styles.textarea} ${styles.input}`} // Kết hợp class
            placeholder="Bạn đã làm được những gì?" 
            value={description} 
            onChange={e => setDescription(e.target.value)} 
          />
        </div>
        
        <div className={styles.formGroup}>
          <label className={styles.label}>Đính kèm minh chứng:</label>
          <input 
            type="file" 
            className={styles.input}
            onChange={e => setFile(e.target.files[0])} 
          />
        </div>

        <div className={styles.actions}>
          <button onClick={handleSubmit} className={styles.btnSave}>Lưu báo cáo</button>
          <button onClick={onClose} className={styles.btnCancel}>Hủy bỏ</button>
        </div>
      </div>
    </div>
  );
};

export default UpdateProgressModal;