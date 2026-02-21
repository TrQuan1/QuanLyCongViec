import React, { useState } from 'react';
import CreateUnitModal from '../../components/unit/CreateUnitModal';
import EmployeeListModal from '../../components/unit/EmployeeListModal';
import styles from './Unit.module.css';
import { useUnitLogic } from '../../hooks/useUnitLogic';

const UnitPage = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingUnit, setEditingUnit] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [viewingEmployeesUnit, setViewingEmployeesUnit] = useState(null);

    const { units, fetchUnits, handleDelete } = useUnitLogic();

    const filteredUnits = units.filter(unit => 
        (unit.unitName || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
        (unit.description || '').toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className={styles.container}>
            {/* HEADER + TÌM KIẾM */}
            <div className={styles.header}>
                <h2 className={styles.title}>QUẢN LÝ ĐƠN VỊ</h2>
                
                <div className={styles.controls}>
                    <input 
                        type="text" 
                        placeholder="🔍 Tìm tên phòng, mô tả..." 
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className={styles.searchInput}
                    />
                    <button 
                        onClick={() => { setEditingUnit(null); setIsModalOpen(true); }} 
                        className={styles.btnCreate}
                    >
                        + Thêm phòng ban
                    </button>
                </div>
            </div>

            {/* DANH SÁCH ĐƠN VỊ */}
            <div className={styles.grid}>
                {filteredUnits.length > 0 ? (
                    filteredUnits.map(unit => (
                        <div 
                            key={unit.id} 
                            className={styles.card}
                            onClick={() => setViewingEmployeesUnit(unit)}
                            title="Bấm để xem danh sách nhân viên"
                        >
                            <h4 className={styles.cardHeader}>{unit.unitName}</h4>
                            
                            {unit.manager && (
                                <div className={styles.managerInfo}>
                                    <b>Trưởng phòng:</b> {unit.manager}
                                </div>
                            )}
                            
                            <p className={styles.description}>{unit.description}</p>
                            
                            <div className={styles.actions}>
                                <button 
                                    className={styles.btnEdit} 
                                    onClick={(e) => { 
                                        e.stopPropagation(); // Chặn sự kiện bấm vào Card
                                        setEditingUnit(unit); 
                                        setIsModalOpen(true); 
                                    }}
                                >
                                    ✏️ Sửa
                                </button>
                                
                                <button 
                                    className={styles.btnDelete} 
                                    onClick={(e) => { 
                                        e.stopPropagation(); // Chặn sự kiện bấm vào Card
                                        handleDelete(unit.id);
                                    }}
                                >
                                    🗑️ Xóa
                                </button>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className={styles.noResults}>
                        <p className={styles.noResultsText}>🚫 Không tìm thấy phòng ban nào phù hợp.</p>
                    </div>
                )}
            </div>
            
            {/* CÁC MODAL */}
            {isModalOpen && (
                <CreateUnitModal 
                    onClose={() => setIsModalOpen(false)} 
                    onRefresh={fetchUnits} 
                    editingData={editingUnit} 
                />
            )}
            
            {viewingEmployeesUnit && (
                <EmployeeListModal 
                    unit={viewingEmployeesUnit} 
                    onClose={() => setViewingEmployeesUnit(null)} 
                />
            )}
        </div>
    );
};

export default UnitPage;