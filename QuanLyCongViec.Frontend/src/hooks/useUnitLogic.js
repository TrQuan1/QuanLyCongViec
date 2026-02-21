import { useState, useEffect, useCallback } from 'react';
import axiosClient from '../api/axiosClient';

export const useUnitLogic = () => {
    const [units, setUnits] = useState([]);

    const fetchUnits = useCallback(async () => {
        try {
            const res = await axiosClient.get('/Units');
            setUnits(res.data);
        } catch (err) { console.error(err); }
    }, []);

    useEffect(() => { fetchUnits(); }, [fetchUnits]);

    const handleDelete = async (id) => {
        if (window.confirm("Bạn có chắc muốn xóa phòng ban này?")) {
            try {
                await axiosClient.delete(`/Units/${id}`);
                fetchUnits();
            } catch (err) { alert("Lỗi khi xóa!"); }
        }
    };

    return { units, fetchUnits, handleDelete };
};