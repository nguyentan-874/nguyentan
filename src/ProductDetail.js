import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom'; // Hook để lấy ID từ URL
import { useCart } from './CartContext'; // Hook để thêm vào giỏ hàng

const ProductDetail = () => {
  const { id } = useParams(); // Lấy ID sản phẩm từ URL
  const { addToCart } = useCart();
  
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Gọi API để lấy chi tiết 1 sản phẩm
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const response = await fetch(`https://fakestoreapi.com/products/${id}`);
        const data = await response.json();
        setProduct(data);
      } catch (err) {
        console.error("Lỗi khi tải chi tiết sản phẩm:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]); // Chạy lại hàm này nếu 'id' thay đổi

  if (loading) {
    return <h2 style={{ textAlign: "center", padding: "40px" }}>Đang tải chi tiết sản phẩm...</h2>;
  }

  if (!product) {
    return <h2 style={{ textAlign: "center", padding: "40px" }}>Không tìm thấy sản phẩm.</h2>;
  }

  // Giao diện trang chi tiết
  return (
    <div style={{ padding: "20px", maxWidth: "1000px", margin: "0 auto", display: "flex", flexWrap: "wrap", gap: "20px" }}>
      <div style={{ flex: "1 1 300px", textAlign: "center" }}>
        <img 
          src={product.image} 
          alt={product.title} 
          style={{ width: "100%", maxWidth: "350px", objectFit: "contain", border: "1px solid #eee", borderRadius: "8px" }} 
        />
      </div>
      <div style={{ flex: "2 1 400px", padding: "10px" }}>
        <h1 style={{ fontSize: "24px", marginTop: 0 }}>{product.title}</h1>
        <p style={{ fontSize: "18px", color: "#666", textTransform: "capitalize", borderBottom: "1px solid #eee", paddingBottom: "15px" }}>
          Loại: {product.category}
        </p>
        <p style={{ fontSize: "16px", lineHeight: 1.6 }}>{product.description}</p>
        <p style={{ fontSize: "28px", fontWeight: "bold", color: "#b12704", margin: "20px 0" }}>
          ${product.price.toFixed(2)}
        </p>
        <button
          onClick={() => addToCart(product)}
          style={{
            padding: "12px 25px",
            fontSize: "18px",
            backgroundColor: "#007bff",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Thêm vào giỏ hàng
        </button>
      </div>
    </div>
  );
};

export default ProductDetail;