import { useState, useMemo } from 'react';

// Hook này nhận đầu vào là danh sách gốc (users)
export const useUserFilter = (users) => {
    // 1. Khai báo các biến trạng thái (State) của việc lọc
    const [searchTerm, setSearchTerm] = useState('');
    const [filterUnit, setFilterUnit] = useState('All');

    // 2. Logic lọc (Dùng useMemo để chỉ lọc lại khi dữ liệu thay đổi -> Tối ưu hiệu năng)
    const filteredUsers = useMemo(() => {
        return users.filter(user => {
            // Lọc theo từ khóa (Tên hoặc Username)
            const matchSearch = 
                (user.fullName || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
                (user.userName || '').toLowerCase().includes(searchTerm.toLowerCase());
            
            // Lọc theo Phòng ban
            const matchUnit = filterUnit === 'All' || (user.unitId === parseInt(filterUnit));

            // Trả về true nếu thỏa mãn cả 2 điều kiện
            return matchSearch && matchUnit;
        });
    }, [users, searchTerm, filterUnit]);

    // 3. Trả về kết quả và các hàm để giao diện điều khiển
    return {
        filteredUsers,  // Danh sách đã lọc (để hiển thị)
        searchTerm,     // Từ khóa hiện tại (để hiện trong ô input)
        setSearchTerm,  // Hàm đổi từ khóa
        filterUnit,     // Phòng ban đang chọn (để hiện trong select)
        setFilterUnit   // Hàm đổi phòng ban
    };
};