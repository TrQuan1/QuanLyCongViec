import React, { useState } from 'react';
import CreateTaskModal from '../../components/task/CreateTaskModal';
import UpdateProgressModal from '../../components/task/UpdateProgressModal';
import styles from './Dashboard.module.css'; // Import CSS Module

// Import Hook và Utils
import { useAuth } from '../../context/AuthContext';
import { useTaskLogic } from '../../hooks/useTaskLogic';
import { formatDate } from '../../utils/formatDate';

const Dashboard = () => {
    // --- 1. STATE UI ---
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingTask, setEditingTask] = useState(null);
    const [updatingTask, setUpdatingTask] = useState(null);
    const [showMyTasks, setShowMyTasks] = useState(false);

    // --- 2. LOGIC DỮ LIỆU ---
    const { user, isAdmin } = useAuth();
    const currentUserId = user?.id || user?.Id;

    // ✅ Lấy handleDelete từ Hook của bạn (Nhớ sửa bước 1 để nó nhận được nhé)
    const { tasks, fetchTasks, handleApprove, handleReject, handleDelete } = useTaskLogic(currentUserId);

    // --- 3. HÀM XỬ LÝ SỰ KIỆN ---
    const openEditModal = (task) => {
        setEditingTask(task);
        setIsModalOpen(true);
    };

    const openCreateModal = () => {
        setEditingTask(null);
        setIsModalOpen(true);
    };

    // Lọc danh sách
    const filteredTasks = tasks.filter(task => {
        if (showMyTasks) return task.assigneeId === currentUserId;
        return true; 
    });

    // --- 4. GIAO DIỆN ---
    return (
        <div className={styles.container}>
            {/* HEADER */}
            <div className={styles.header}>
                <h2 className={styles.title}>DANH SÁCH CÔNG VIỆC</h2>
                {isAdmin && (
                    <button onClick={openCreateModal} className={styles.btnCreate}>
                        + Giao việc mới
                    </button>
                )}
            </div>

            {/* THANH BỘ LỌC */}
            <div className={styles.filterBar}>
                <label className={styles.filterLabel}>
                    <input 
                        type="checkbox" 
                        className={styles.checkbox}
                        checked={showMyTasks} 
                        onChange={(e) => setShowMyTasks(e.target.checked)} 
                    />
                    🎯 Chỉ hiện công việc của tôi
                </label>
                <span className={styles.filterCount}>
                    Hiển thị: <b>{filteredTasks.length}</b> công việc
                </span>
            </div>

            {/* LƯỚI CÔNG VIỆC */}
            <div className={styles.grid}>
                {filteredTasks.map(task => (
                    <div key={task.id} className={styles.card}>
                        
                        {/* NÚT SỬA / XÓA (Hiện khi hover, chỉ Admin thấy) */}
                        {isAdmin && (
                            <div className={styles.cardActions}>
                                <button 
                                    className={`${styles.btnIcon} ${styles.btnEdit}`}
                                    onClick={() => openEditModal(task)}
                                    title="Sửa thông tin"
                                >
                                    ✏️
                                </button>
                                {/* ✅ Gọi hàm handleDelete của bạn tại đây */}
                                <button 
                                    className={`${styles.btnIcon} ${styles.btnDelete}`}
                                    onClick={() => handleDelete(task.id)} 
                                    title="Xóa công việc"
                                >
                                    🗑️
                                </button>
                            </div>
                        )}

                        {/* NỘI DUNG THẺ */}
                        <h3 className={styles.taskTitle} title={task.title}>{task.title}</h3>

                        <div className={styles.assigneeBox}>
                            <span className={styles.assigneeLabel}>👤 Phụ trách:</span>
                            <strong className={styles.assigneeName}> {task.assigneeName || "Chưa giao"}</strong>
                        </div>

                        <p className={styles.taskDesc}>{task.description}</p>
                        
                        <div className={styles.progressInfo}>
                            <span>Tiến độ</span>
                            <span className={task.percentComplete === 100 ? styles.progressTextDone : styles.progressText}>
                                {task.percentComplete}%
                            </span>
                        </div>
                        <div className={styles.progressContainer}>
                            <div className={styles.progressBar} style={{width: `${task.percentComplete}%`}}></div>
                        </div>

                        <div className={styles.deadlineBox}>
                            📅 Hạn chót: <b>{formatDate(task.deadline)}</b>
                        </div>

                        <div className={styles.logTitle}>📜 Nhật ký báo cáo:</div>
                        <div className={styles.logContainer}>
                            {(task.reports || []).length > 0 ? (
                                task.reports.map((prog, index) => (
                                    <div key={index} className={styles.logItem}>
                                        <div className={styles.logPercent}>
                                            {prog.percentage}%: {prog.description}
                                        </div>
                                        <div className={styles.logDate}>{formatDate(prog.updatedAt)}</div>
                                    </div>
                                ))
                            ) : (
                                <div className={styles.emptyLog}>Chưa có báo cáo nào</div>
                            )}
                        </div>

                        {/* TRẠNG THÁI & ACTION */}
                        {task.status === 3 ? ( 
                            <div className={styles.statusWait}>
                                ⚠️ <b>Đang chờ phê duyệt</b>
                                {isAdmin && (
                                    <div className={styles.btnGroup}>
                                        <button className={styles.btnApprove} onClick={() => handleApprove(task.id)}>✔ DUYỆT</button>
                                        <button className={styles.btnReject} onClick={() => handleReject(task.id)}>✘ TỪ CHỐI</button>
                                    </div>
                                )}
                            </div>
                        ) : task.status === 2 ? (
                             <div className={styles.statusDone}>✅ Đã hoàn thành</div>
                        ) : (
                            (task.assigneeId === currentUserId || isAdmin) ? (
                                <button onClick={() => setUpdatingTask(task)} className={styles.btnUpdate}>
                                    ✏️ Cập nhật tiến độ
                                </button>
                            ) : (
                                <div className={styles.noPermission}>(Không có quyền cập nhật)</div>
                            )
                        )}
                    </div>
                ))}
            </div>

            {/* MODAL */}
            {isModalOpen && (
                <CreateTaskModal 
                    onClose={() => setIsModalOpen(false)} 
                    onRefresh={fetchTasks} 
                    editingData={editingTask} 
                />
            )}
            
            {updatingTask && (
                <UpdateProgressModal 
                    task={updatingTask} 
                    onClose={() => setUpdatingTask(null)} 
                    onRefresh={fetchTasks} 
                />
            )}
        </div>
    );
};

export default Dashboard;