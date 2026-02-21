import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';

// 👇 CẬP NHẬT ĐƯỜNG DẪN IMPORT SIDEBAR (Quan trọng: Đã chuyển vào components/common)
import Sidebar from './components/common/Sidebar'; 

import NotificationPage from './pages/Notification/NotificationPage'; // ✅ Đã import trang thông báo

// Import các trang khác
import Login from './pages/Login'; 
import Dashboard from './pages/Dashboard';
import Unit from './pages/Unit';
import User from './pages/User';

// --- Component bảo vệ (PrivateRoute) ---
const PrivateRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) return null; // Hoặc return <LoadingSpinner /> nếu có

  // Nếu có user -> Cho vào, Không có -> Đá về Login
  return user ? children : <Navigate to="/login" />;
};

const AppContent = () => {
  const location = useLocation();
  const { user } = useAuth(); 
  
  // Kiểm tra xem có đang ở trang Login không
  const isLoginPage = location.pathname.toLowerCase() === '/login';

  // Điều kiện hiện Sidebar: Phải có User đăng nhập VÀ không ở trang Login
  const showSidebar = user && !isLoginPage;

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f5f6fa' }}>
      
      {/* 1. SIDEBAR */}
      {showSidebar && (
        // Lưu ý: Class .sidebar trong CSS đã có position: fixed rồi
        // Nhưng giữ thẻ div này cũng không sao, giúp đảm bảo layout
        <div style={{ position: 'fixed', top: 0, left: 0, height: '100vh', zIndex: 1000 }}>
           <Sidebar />
        </div>
      )}
      
      {/* 2. NỘI DUNG CHÍNH */}
      <div style={{ 
        // Nếu hiện Sidebar thì đẩy lề 260px
        marginLeft: showSidebar ? '260px' : '0px', 
        padding: isLoginPage ? '0' : '20px',
        transition: 'all 0.3s'
      }}>
        <Routes>
          <Route path="/login" element={<Login />} />
          
          <Route path="/dashboard" element={
            <PrivateRoute><Dashboard /></PrivateRoute>
          } />
          
          <Route path="/units" element={
            <PrivateRoute><Unit /></PrivateRoute>
          } />
          
          <Route path="/users" element={
            <PrivateRoute><User /></PrivateRoute>
          } />

          {/* 👇 THÊM ROUTE THÔNG BÁO VÀO ĐÂY 👇 */}
          <Route path="/notifications" element={
            <PrivateRoute><NotificationPage /></PrivateRoute>
          } />
          {/* ---------------------------------- */}

          {/* Mặc định chuyển về Dashboard */}
          <Route path="/" element={<Navigate to="/dashboard" />} />
          <Route path="*" element={<Navigate to="/dashboard" />} />
        </Routes>
      </div>
    </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <AppContent />
      </Router>
    </AuthProvider>
  );
}

export default App;