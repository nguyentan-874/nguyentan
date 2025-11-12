import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom'; // Hook để lấy ID từ URL
import { supabase } from './supabaseClient'; // 1. IMPORT SUPABASE
import { useCart } from './CartContext';   // 2. IMPORT GIỎ HÀNG

const Chitietsanpham = () => {
  const { id } = useParams(); // Lấy ID sản phẩm từ URL (ví dụ: /sanpham/12)
  const { addToCart } = useCart();
  
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // 3. HÀM LẤY DỮ LIỆU TỪ SUPABASE
    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError(null);

        // "Hãy TỪ bảng 'products', CHỌN tất cả (*),
        // NƠI (where) 'id' bằng với id từ URL,
        // và chỉ lấy 1 (single)"
        const { data, error } = await supabase
          .from('products')
          .select('*')
          .eq('id', id)
          .single(); // .single() để lấy 1 đối tượng, không phải mảng

        if (error) {
          throw error;
        }
        
        setProduct(data);
      } catch (err) {
        console.error("Lỗi khi tải chi tiết sản phẩm:", err);
        setError(err);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]); // Chạy lại hàm này nếu 'id' thay đổi

  // 4. GIAO DIỆN LOADING VÀ LỖI
  if (loading) {
    return (
      <div className="p-10 text-center text-lg font-semibold">
        Đang tải chi tiết sản phẩm...
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="p-10 text-center text-red-600">
        <h2 className="text-2xl font-bold mb-4">Lỗi: Không tìm thấy sản phẩm</h2>
        <p>{error?.message || "Sản phẩm bạn tìm không tồn tại."}</p>
      </div>
    );
  }

  // 5. GIAO DIỆN HIỂN THỊ SẢN PHẨM (ĐÃ DÙNG TAILWIND)
  return (
    <div className="bg-white p-5">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10">
        
        {/* Cột bên trái: Hình ảnh */}
        <div className="bg-white p-4 rounded-lg flex justify-center items-center">
          <img 
            src={product.image} 
            alt={product.title} 
            className="w-full max-w-md h-auto object-cover rounded-lg"
            onError={(e) => { e.target.onerror = null; e.target.src="https://placehold.co/600x600?text=No+Image"; }}
          />
        </div>
        
        {/* Cột bên phải: Thông tin */}
        <div className="p-4 flex flex-col justify-center">
          <span className="text-sm font-semibold text-blue-600 mb-2 uppercase">
            {product.category || 'CHƯA PHÂN LOẠI'}
          </span>
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            {product.title}
          </h1>
          
          <p className="text-3xl font-bold text-red-600 mb-5">
            ${product.price}
          </p>

          {/* NÚT THÊM VÀO GIỎ (VỚI ICON) */}
          <button
            onClick={() => addToCart(product)}
            className="w-full bg-blue-600 text-white font-semibold py-3 px-6 rounded-lg shadow-md hover:bg-blue-700 transition duration-300 flex items-center justify-center gap-2 text-lg"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
            </svg>
            Thêm vào giỏ hàng
          </button>
          
          {/* HIỂN THỊ MÔ TẢ (LẤY TỪ SUPABASE) */}
          <div className="mt-6 border-t border-gray-200 pt-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-3">
              Mô tả sản phẩm
            </h3>
            <p className="text-base text-gray-700 leading-relaxed whitespace-pre-wrap">
              {product.description || "Sản phẩm này chưa có mô tả."}
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Chitietsanpham;