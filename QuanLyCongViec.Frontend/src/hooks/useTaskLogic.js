import { useState, useEffect, useCallback } from 'react';
import axiosClient from '../api/axiosClient';
import { taskApi } from '../api/taskApi';

export const useTaskLogic = (currentAdminId) => {
    const [tasks, setTasks] = useState([]);

    // useCallback để tránh tạo lại hàm không cần thiết
    const fetchTasks = useCallback(async () => {
        try {
            const res = await axiosClient.get('/Tasks');
            setTasks(res.data);
        } catch (err) { console.error(err); }
    }, []);

    useEffect(() => {
        fetchTasks();
    }, [fetchTasks]);

    //hàm xóa
    const handleDelete = useCallback(async (taskId) => {
    if (!window.confirm("Bạn có chắc muốn xóa công việc này không?")) return false;

    try {
        await taskApi.delete(taskId);
        // Có thể emit toast/notification ở đây nếu muốn thống nhất
        await fetchTasks(); // refresh
        return true;
    } catch (error) {
        console.error(error);
        alert("Lỗi khi xóa công việc!");
        return false;
    }
}, [fetchTasks]);

    // Hàm Phê Duyệt
    const handleApprove = async (taskId) => {
        if (!currentAdminId) {
            alert("Lỗi: Không tìm thấy ID Admin. Hãy đăng xuất và đăng nhập lại!");
            return;
        }
        if(window.confirm("Xác nhận hoàn thành công việc này?")) {
            try {
                await axiosClient.patch(`/Tasks/${taskId}/approve?adminId=${currentAdminId}`);
                alert("Đã phê duyệt thành công!");
                fetchTasks();
            } catch (err) { alert("Lỗi phê duyệt!"); }
        }
    };

    // Hàm Từ Chối
    const handleReject = async (taskId) => {
        if (!currentAdminId) {
            alert("Lỗi: Không tìm thấy ID Admin. Hãy đăng xuất và đăng nhập lại!");
            return;
        }
        if(window.confirm("Từ chối báo cáo và yêu cầu làm lại?")) {
            try {
                await axiosClient.patch(`/Tasks/${taskId}/reject?adminId=${currentAdminId}`);
                alert("Đã từ chối báo cáo!");
                fetchTasks();
            } catch (err) { alert("Lỗi khi từ chối!"); }
        }
    };

    return { tasks, fetchTasks, handleApprove, handleReject, handleDelete };
};