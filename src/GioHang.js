import React from "react";
import { useCart } from "./CartContext";
import { Link } from "react-router-dom";

const GioHang = () => {
  // 1. LẤY HÀM clearCart VÀ showToast
  const { cart, removeFromCart, updateQuantity, clearCart, showToast } = useCart();

  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  // 2. TẠO HÀM XỬ LÝ THANH TOÁN
  const handleCheckout = () => {
    // Xóa giỏ hàng
    clearCart();
    // Hiển thị thông báo thành công
    showToast("Thanh toán thành công!", "success");
  };

  if (cart.length === 0) {
    return (
      <div style={{ padding: "40px 20px", textAlign: "center" }}>
        <h2 style={{ marginBottom: "20px" }}>Giỏ hàng của bạn đang trống!</h2>
        <Link to="/trang5" style={{ fontSize: "1.2em", color: "#007bff", textDecoration: "none" }}>
          Quay lại mua sắm
        </Link>
      </div>
    );
  }

  return (
    <div style={{ padding: "20px", maxWidth: "1000px", margin: "0 auto" }}>
      <h2 style={{ textAlign: "center", marginBottom: "30px" }}>Chi Tiết Giỏ Hàng</h2>
      {cart.map((item) => (
        <div
          key={item.id}
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            marginBottom: "15px",
            borderBottom: "1px solid #ddd",
            paddingBottom: "15px",
            gap: "10px"
          }}
        >
          <img
            src={item.image}
            alt={item.title}
            style={{ width: "80px", height: "80px", objectFit: "contain", marginRight: "15px" }}
          />
          <div style={{ flexGrow: 1, minWidth: "200px" }}>
            <h4 style={{ margin: 0, fontSize: "16px" }}>{item.title}</h4>
            <p style={{ margin: "5px 0" }}>${item.price.toFixed(2)}</p>
          </div>
          <div style={{ display: "flex", alignItems: "center" }}>
            <button onClick={() => updateQuantity(item.id, -1)} style={{ padding: "5px 10px", cursor: "pointer" }}>-</button>
            <span style={{ padding: "0 15px", fontSize: "1.1em", fontWeight: "bold" }}>{item.quantity}</span>
            <button onClick={() => updateQuantity(item.id, 1)} style={{ padding: "5px 10px", cursor: "pointer" }}>+</button>
          </div>
          <p style={{ minWidth: "80px", textAlign: "right", fontWeight: "bold", fontSize: "1.1em" }}>
            ${(item.price * item.quantity).toFixed(2)}
          </p>
          <button
            onClick={() => removeFromCart(item.id)} // Hàm này đã có thông báo
            style={{ marginLeft: "15px", background: "#ff4d4d", color: "white", border: "none", padding: "8px 10px", borderRadius: "4px", cursor: "pointer" }}
          >
            Xóa
          </button>
        </div>
      ))}
      <div style={{ textAlign: "right", marginTop: "20px" }}>
        <h3 style={{ fontSize: "1.5em" }}>Tổng Tiền: ${totalPrice.toFixed(2)}</h3>
        {/* 3. THÊM onClick VÀO NÚT THANH TOÁN */}
        <button 
          onClick={handleCheckout} 
          style={{ padding: "12px 25px", fontSize: "1.2em", background: "#28a745", color: "white", border: "none", borderRadius: "5px", cursor: "pointer" }}
        >
          Tiến hành Thanh Toán
        </button>
      </div>
    </div>
  );
};

export default GioHang;