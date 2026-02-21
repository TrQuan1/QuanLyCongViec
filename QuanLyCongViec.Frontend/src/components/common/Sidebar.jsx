import React, { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import styles from './Sidebar.module.css';
import { notificationApi } from '../../api/notificationApi';

const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  
  // State lưu số lượng tin chưa đọc
  const [unreadCount, setUnreadCount] = useState(0);

  // Lấy thông tin User an toàn
  const userString = localStorage.getItem('user');
  const user = userString ? JSON.parse(userString) : {}; 
  const userId = user?.id || user?.Id;
  
  const avatarLetter = (user.username || user.Username || "A").charAt(0).toUpperCase();
  const displayName = user.username || user.Username || "Admin";

  const handleLogout = () => {
    localStorage.clear();
    navigate('/');
  };

  // --- LOGIC ĐẾM SỐ THÔNG BÁO ---
  const updateBadge = async () => {
      if (!userId) return;
      try {
          const res = await notificationApi.getMyNotifications(userId);
          // Đếm những cái nào isRead == false
          const count = res.data.filter(n => !n.isRead).length;
          setUnreadCount(count);
      } catch (e) {
          console.error("Lỗi lấy thông báo sidebar:", e);
      }
  };

  useEffect(() => {
      updateBadge(); // Gọi lần đầu khi vào web

      // Lắng nghe sự kiện "notificationUpdated" từ trang NotificationPage
      window.addEventListener('notificationUpdated', updateBadge);
      
      // Dọn dẹp sự kiện khi component bị hủy
      return () => window.removeEventListener('notificationUpdated', updateBadge);
  }, [userId]);
  // ------------------------------

  return (
    <div className={styles.sidebar}>
      {/* --- PHẦN 1: THÔNG TIN USER --- */}
      <div className={styles.userProfile}>
        <div className={styles.avatar}>{avatarLetter}</div>
        <div className={styles.userInfo}>
          <div style={{ fontWeight: 'bold' }}>{displayName}</div>
          <div style={{ fontSize: '12px', opacity: 0.8 }}>
             {(user.role === 'Admin' || user.Role === 'Admin') ? 'Quản trị viên' : 'Nhân viên'}
          </div>
        </div>
      </div>

      {/* --- PHẦN 2: MENU CHỨC NĂNG --- */}
      <div className={styles.menu}>
        
        {/* 1. Bảng công việc */}
        <div 
          className={`${styles.item} ${location.pathname === '/dashboard' ? styles.activeItem : ''}`}
          onClick={() => navigate('/dashboard')}
        >
          📊 Bảng công việc
        </div>

        {/* --- MỤC MỚI: THÔNG BÁO --- */}
        <div 
          className={`${styles.item} ${location.pathname === '/notifications' ? styles.activeItem : ''}`}
          onClick={() => navigate('/notifications')}
          style={{position: 'relative'}} // Để căn chỉnh số đỏ
        >
          🔔 Thông báo
          
          {/* HIỂN THỊ SỐ ĐỎ (Badge) */}
          {unreadCount > 0 && (
              <span className={styles.badge}>
                  {unreadCount > 99 ? '99+' : unreadCount}
              </span>
          )}
        </div>
        {/* ------------------------- */}

        {/* 3. Quản lý đơn vị */}
        <div 
          className={`${styles.item} ${location.pathname === '/units' ? styles.activeItem : ''}`}
          onClick={() => navigate('/units')}
        >
          🏢 Quản lý đơn vị
        </div>

        {/* 4. Nhân sự */}
        <div 
          className={`${styles.item} ${location.pathname === '/users' ? styles.activeItem : ''}`}
          onClick={() => navigate('/users')}
        >
          👥 Nhân sự
        </div>
      </div>

      {/* --- PHẦN 3: NÚT ĐĂNG XUẤT --- */}
      <button onClick={handleLogout} className={styles.logoutBtn}>
        Đăng xuất
      </button>
    </div>
  );
};

export default Sidebar;