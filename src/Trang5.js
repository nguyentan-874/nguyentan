import React, { useState, useEffect, useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "./supabaseClient";
import { useCart } from "./CartContext"; // Import giỏ hàng

// Định nghĩa các danh mục (giống Trang 4)
const CATEGORIES = [
  "men's clothing",
  "women's clothing",
  "jewelery",
  "electronics",
];

const Trang5 = () => {
  const navigate = useNavigate();
  const { addToCart } = useCart(); // Lấy hàm thêm vào giỏ

  // --- State cho dữ liệu ---
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // --- State cho Lọc (Filter) ---
  const [searchTerm, setSearchTerm] = useState("");
  const [filterCategory, setFilterCategory] = useState("all");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  // --- State cho Sắp xếp (Sort) ---
  const [sortOrder, setSortOrder] = useState("default");

  // --- HÀM LẤY DỮ LIỆU TỪ SUPABASE ---
  useEffect(() => {
    getProducts();
  }, []);

  const getProducts = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('products')
      .select('*');

    if (error) {
      console.error("Lỗi khi lấy dữ liệu Supabase:", error);
      setError(error);
    } else {
      setProducts(data);
    }
    setLoading(false);
  };

  // --- LOGIC LỌC & SẮP XẾP (Giống hệt Trang 4) ---
  const filteredAndSortedProducts = useMemo(() => {
    let tempProducts = [...products]; 
    if (filterCategory !== "all") {
      tempProducts = tempProducts.filter(p => p.category === filterCategory);
    }
    if (searchTerm) {
      tempProducts = tempProducts.filter((p) =>
        p.title.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    const min = parseFloat(minPrice);
    if (!isNaN(min) && min >= 0) {
      tempProducts = tempProducts.filter(p => p.price >= min);
    }
    const max = parseFloat(maxPrice);
    if (!isNaN(max) && max > 0) {
      tempProducts = tempProducts.filter(p => p.price <= max);
    }
    if (sortOrder === "price-asc") {
      tempProducts.sort((a, b) => a.price - b.price);
    } else if (sortOrder === "price-desc") {
      tempProducts.sort((a, b) => b.price - a.price);
    } else if (sortOrder === "default") {
      tempProducts.sort((a, b) => b.id - a.id);
    }
    return tempProducts;
  }, [products, searchTerm, filterCategory, minPrice, maxPrice, sortOrder]);

  // --- GIAO DIỆN (RENDER) ---

  if (loading && products.length === 0) {
    return (
      <div className="p-5 text-center text-lg font-semibold">
        Đang tải cửa hàng...
      </div>
    );
  }
  if (error) {
     return (
      <div className="p-5 text-center text-red-600">
        <h2 className="text-2xl font-bold mb-4">Lỗi khi tải dữ liệu!</h2>
        <p className="mb-2">{error.message}</p>
      </div>
    );
  }

  return (
    <div className="p-5 bg-white min-h-screen">
      <h2 className="text-3xl font-bold text-center mb-6 text-gray-800">
        CHÀO MỪNG ĐẾN VỚI CỬA HÀNG
      </h2>

      {/* Thanh công cụ: Lọc & Sắp xếp (Không có nút Thêm) */}
      <div className="max-w-6xl mx-auto mb-6 flex flex-col gap-4">
        {/* Hàng 1: Sắp xếp */}
        <div className="flex justify-end items-center">
          <div className="flex items-center gap-2">
            <label htmlFor="sort" className="font-semibold text-gray-700">Sắp xếp:</label>
            <select
              id="sort"
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
              className="p-2 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500"
            >
              <option value="default">Mới nhất</option>
              <option value="price-asc">Giá: Thấp đến Cao</option>
              <option value="price-desc">Giá: Cao đến Thấp</option>
            </select>
          </div>
        </div>

        {/* Hàng 2: Bộ Lọc */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 p-4 bg-white rounded-lg shadow">
          <input
            type="text"
            placeholder="Tìm theo tên..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="p-2 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500"
          />
          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            className="p-2 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">Tất cả Danh mục</option>
            {CATEGORIES.map(cat => (
              <option key={cat} value={cat}>
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </option>
            ))}
          </select>
          <input
            type="number"
            placeholder="Giá từ (Min)"
            min="0"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
            className="p-2 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500"
          />
          <input
            type="number"
            placeholder="Giá đến (Max)"
            min="0"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            className="p-2 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* DANH SÁCH SẢN PHẨM */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 max-w-6xl mx-auto">
        {filteredAndSortedProducts.map((p) => (
          <div
            key={p.id}
            className="bg-white border border-gray-200 rounded-lg shadow-md overflow-hidden flex flex-col justify-between"
          >
            {/* BỌC ẢNH VÀ TEXT BẰNG <Link> */}
            <Link 
              to={`/sanpham/${p.id}`} // Dẫn đến trang chi tiết
              className="block hover:bg-gray-50 transition-transform duration-300 ease-in-out hover:shadow-inner"
            >
              <img
                src={p.image}
                alt={p.title}
                className="h-48 w-full object-cover p-4 bg-white"
                onError={(e) => { e.target.onerror = null; e.target.src="https://placehold.co/400x400?text=No+Image"; }}
              />
              <div className="p-4 flex flex-col flex-grow">
                <span className="text-xs font-semibold text-blue-600 mb-1">
                  {p.category ? p.category.toUpperCase() : 'KHÔNG CÓ DANH MỤC'}
                </span>
                <h4 className="text-sm font-semibold text-gray-800 h-16 overflow-hidden mb-2">
                  {p.title}
                </h4>
                <p className="text-lg font-bold text-gray-900 mt-auto">
                  ${p.price}
                </p>
              </div>
            </Link>
            
            {/* NÚT THÊM VÀO GIỎ */}
            <div className="border-t border-gray-200 p-2 text-center bg-gray-50">
               <button
                onClick={(e) => {
                    e.stopPropagation(); // Ngăn <Link> chạy khi bấm nút
                    addToCart(p);
                }}
                className="bg-blue-600 text-white font-semibold py-2 px-4 rounded-md shadow-sm hover:bg-blue-700 transition w-full flex items-center justify-center gap-2"
              >
                {/* Icon giỏ hàng + */}
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                </svg>
                Thêm vào giỏ
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Trang5;