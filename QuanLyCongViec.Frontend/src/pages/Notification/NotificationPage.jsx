import React, { useState, useEffect } from 'react';
import { notificationApi } from '../../api/notificationApi';
import { useAuth } from '../../context/AuthContext';
import styles from './NotificationPage.module.css'; // Tạo file css sau nhé

const NotificationPage = () => {
    const [notifications, setNotifications] = useState([]);
    const { user } = useAuth();
    const userId = user?.id || user?.Id;

    // Tải thông báo
    const fetchNotifs = async () => {
        if (!userId) return;
        try {
            const res = await notificationApi.getMyNotifications(userId);
            setNotifications(res.data);
        } catch (err) { console.error(err); }
    };

    useEffect(() => { fetchNotifs(); }, [userId]);

    // Hàm xử lý: Đánh dấu đã đọc
    const handleMarkRead = async (id, isRead) => {
        if (isRead) return; // Đã đọc rồi thì thôi
        try {
            await notificationApi.markAsRead(id);
            // Cập nhật giao diện ngay lập tức (để không phải tải lại trang)
            setNotifications(prev => prev.map(n => 
                n.id === id ? { ...n, isRead: true } : n
            ));
            // Phát sự kiện để Sidebar cập nhật lại số (Thủ thuật nhỏ)
            window.dispatchEvent(new Event('notificationUpdated'));
        } catch (err) { console.error(err); }
    };

    // Hàm xử lý: Xóa
    const handleDelete = async (id) => {
        if(!window.confirm("Xóa thông báo này?")) return;
        try {
            await notificationApi.delete(id);
            setNotifications(prev => prev.filter(n => n.id !== id));
            window.dispatchEvent(new Event('notificationUpdated'));
        } catch (err) { console.error(err); }
    };

    return (
        <div className={styles.container}>
            <h2 className={styles.title}>🔔 THÔNG BÁO CỦA BẠN</h2>
            
            <div className={styles.list}>
                {notifications.length === 0 && <p>Bạn không có thông báo nào.</p>}
                
                {notifications.map(n => (
                    <div 
                        key={n.id} 
                        className={`${styles.item} ${!n.isRead ? styles.unread : ''}`}
                        onClick={() => handleMarkRead(n.id, n.isRead)}
                    >
                        <div className={styles.content}>
                            <p className={styles.message}>{n.message}</p>
                            <span className={styles.time}>{new Date(n.createdAt).toLocaleString()}</span>
                        </div>
                        <button onClick={(e) => { e.stopPropagation(); handleDelete(n.id); }} className={styles.btnDelete}>🗑️</button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default NotificationPage;