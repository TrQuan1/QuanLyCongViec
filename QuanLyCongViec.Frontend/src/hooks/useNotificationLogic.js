import { useState, useEffect } from 'react';
import { notificationApi } from '../api/notificationApi';

export const useNotificationLogic = (userId, dependency) => {
    const [notifications, setNotifications] = useState([]);

    useEffect(() => {
        if (userId) {
            const loadNotifs = async () => {
                try {
                    const res = await notificationApi.getMyNotifications(userId);
                    setNotifications(res.data);
                } catch (err) {
                    console.error("Lỗi tải thông báo:", err);
                }
            };
            loadNotifs();
        }
    }, [userId, dependency]); 

    return { notifications };
};