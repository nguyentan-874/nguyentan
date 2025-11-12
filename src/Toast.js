import React from 'react';
import { useCart } from './CartContext'; // Import hook để lấy state
import './Toast.css'; // Import CSS

const Toast = () => {
  const { toast } = useCart(); // Lấy state toast từ Context

  if (!toast) {
    return null; // Nếu không có thông báo, không hiển thị gì
  }

  // Hiển thị thông báo, type sẽ là 'success' hoặc 'error'
  return (
    <div className={`toast-notification ${toast.type}`}>
      {toast.message}
    </div>
  );
};

export default Toast;