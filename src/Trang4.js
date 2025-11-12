import React, { useState, useEffect, useMemo } from "react";
import { useNavigate, Link } from "react-router-dom";
import { supabase } from "./supabaseClient";

// Định nghĩa các danh mục
const CATEGORIES = [
  "men's clothing",
  "women's clothing",
  "jewelery",
  "electronics",
];

const Trang4 = () => {
  const navigate = useNavigate();

  // --- (Tất cả các State đều giữ nguyên) ---
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterCategory, setFilterCategory] = useState("all");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [sortOrder, setSortOrder] = useState("default");
  const [showForm, setShowForm] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({ id: null, title: "", price: "", image: "", category: "", description: "" });
  const [formErrors, setFormErrors] = useState({});
  const [showConfirmDelete, setShowConfirmDelete] = useState(false);
  const [productToDelete, setProductToDelete] = useState(null);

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

  const validateForm = () => {
    const errors = {};
    if (!formData.title) errors.title = "Tên sản phẩm không được bỏ trống";
    if (!formData.price) errors.price = "Giá không được bỏ trống";
    else if (isNaN(formData.price)) errors.price = "Giá phải là một con số";
    if (!formData.image) errors.image = "Link ảnh không được bỏ trống";
    if (!formData.category) errors.category = "Bạn phải chọn một danh mục";
    if (!formData.description) errors.description = "Mô tả không được bỏ trống";
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    setLoading(true);
    let dbError = null;
    const productData = {
      title: formData.title,
      price: formData.price,
      image: formData.image,
      category: formData.category,
      description: formData.description
    };
    if (isEditing) {
      const { error } = await supabase
        .from('products')
        .update(productData)
        .eq('id', formData.id);
      dbError = error;
    } else {
      const { error } = await supabase
        .from('products')
        .insert([productData]);
      dbError = error;
    }
    if (dbError) {
      console.error("Lỗi Supabase:", dbError);
      setError(dbError);
    } else {
      await getProducts();
      closeModals();
    }
    setLoading(false);
  };

  const handleAddClick = () => {
    setIsEditing(false);
    setFormData({ id: null, title: "", price: "", image: "", category: "", description: "" });
    setFormErrors({});
    setShowForm(true);
  };

  const handleEditClick = (product) => {
    setIsEditing(true);
    setFormData({ 
      id: product.id, 
      title: product.title, 
      price: product.price, 
      image: product.image,
      category: product.category || "",
      description: product.description || ""
    });
    setFormErrors({});
    setShowForm(true);
  };
  
  const handleDeleteClick = (product) => {
    setProductToDelete(product);
    setShowConfirmDelete(true);
  };

  const closeModals = () => {
    setShowForm(false);
    setShowConfirmDelete(false);
    setProductToDelete(null);
  };

  const confirmDelete = async () => {
    if (!productToDelete) return;
    setLoading(true);
    const { error } = await supabase
      .from('products')
      .delete()
      .eq('id', productToDelete.id);
    if (error) {
      console.error("Lỗi khi xóa:", error);
      setError(error);
    } else {
      await getProducts();
    }
    closeModals();
    setLoading(false);
  };

  // --- GIAO DIỆN (RENDER) ---

  if (loading && products.length === 0) {
     return (
      <div className="p-5 text-center text-lg font-semibold">
        Đang tải sản phẩm từ Supabase...
      </div>
    );
  }
  if (error && products.length === 0) {
     return (
      <div className="p-5 text-center text-red-600">
        <h2 className="text-2xl font-bold mb-4">Lỗi khi tải dữ liệu!</h2>
        <p className="mb-2">{error.message}</p>
        <p className="text-sm text-gray-700">
          <b>Mẹo:</b> Bạn đã tạo Policy "Enable read access for everyone" cho bảng 'products' chưa?
        </p>
      </div>
    );
  }

  return (
    <div className="p-5 bg-gray-50 min-h-screen">
      <h2 className="text-3xl font-bold text-center mb-6 text-gray-800">
       Quản lý Sản phẩm (Admin)
      </h2>

      {/* Thanh công cụ: Nút Thêm + Lọc */}
      <div className="max-w-6xl mx-auto mb-6 flex flex-col gap-4">
        {/* Hàng 1: Nút Thêm + Sắp xếp */}
        <div className="flex flex-col md:flex-row gap-4 justify-between items-center">
          <button
            onClick={handleAddClick}
            className="w-full md:w-auto bg-blue-600 text-white font-bold py-2 px-6 rounded-lg shadow-md hover:bg-blue-700 transition duration-300"
          >
            + Thêm Sản phẩm mới
          </button>
          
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
              to={`/sanpham/${p.id}`}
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
            
            {/* CÁC NÚT ĐỂ BÊN NGOÀI <Link> */}
            <div className="border-t border-gray-200 p-2 flex justify-end gap-2 bg-gray-50">
              {/* === SỬA LỖI Ở ĐÂY === */}
              <button
                onClick={(e) => {
                  e.stopPropagation(); // Ngăn sự kiện click nổi bọt
                  handleEditClick(p);
                }}
                className="bg-yellow-400 text-gray-800 font-semibold py-1 px-4 rounded-md shadow-sm hover:bg-yellow-500 transition"
              >
                Sửa
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation(); // Ngăn sự kiện click nổi bọt
                  handleDeleteClick(p);
                }}
                className="bg-red-500 text-white font-semibold py-1 px-4 rounded-md shadow-sm hover:bg-red-600 transition"
              >
                Xóa
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* --- MODAL THÊM/SỬA (Không thay đổi) --- */}
      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 p-4 overflow-y-auto">
          <div className="bg-white p-6 rounded-lg shadow-xl w-full max-w-lg my-8">
            <h3 className="text-2xl font-bold mb-4">
              {isEditing ? "Sửa Sản phẩm" : "Thêm Sản phẩm mới"}
            </h3>
            <form onSubmit={handleFormSubmit} noValidate>
              {/* Tên sản phẩm */}
              <div className="mb-4">
                <label className="block text-gray-700 font-semibold mb-1">Tên sản phẩm</label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleFormChange}
                  className={`w-full p-2 border rounded-lg ${formErrors.title ? 'border-red-500' : 'border-gray-300'}`}
                />
                {formErrors.title && <p className="text-red-500 text-sm mt-1">{formErrors.title}</p>}
              </div>

              {/* Ô Chọn Danh mục */}
              <div className="mb-4">
                <label className="block text-gray-700 font-semibold mb-1">Danh mục</label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleFormChange}
                  className={`w-full p-2 border rounded-lg ${formErrors.category ? 'border-red-500' : 'border-gray-300'}`}
                >
                  <option value="">-- Chọn danh mục --</option>
                  {CATEGORIES.map(cat => (
                    <option key={cat} value={cat}>
                      {cat.charAt(0).toUpperCase() + cat.slice(1)}
                    </option>
                  ))}
                </select>
                {formErrors.category && <p className="text-red-500 text-sm mt-1">{formErrors.category}</p>}
              </div>

              {/* Giá */}
              <div className="mb-4">
                <label className="block text-gray-700 font-semibold mb-1">Giá</label>
                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleFormChange}
                  className={`w-full p-2 border rounded-lg ${formErrors.price ? 'border-red-500' : 'border-gray-300'}`}
                />
                {formErrors.price && <p className="text-red-500 text-sm mt-1">{formErrors.price}</p>}
              </div>
              
              {/* Link ảnh */}
              <div className="mb-4">
                <label className="block text-gray-700 font-semibold mb-1">Link ảnh</label>
                <input
                  type="text"
                  name="image"
                  value={formData.image}
                  onChange={handleFormChange}
                  className={`w-full p-2 border rounded-lg ${formErrors.image ? 'border-red-500' : 'border-gray-300'}`}
                />
                {formErrors.image && <p className="text-red-500 text-sm mt-1">{formErrors.image}</p>}
              </div>
              
              {/* Ô Mô tả */}
              <div className="mb-4">
                <label className="block text-gray-700 font-semibold mb-1">Mô tả sản phẩm</label>
                <textarea
                  name="description"
                  rows="4"
                  value={formData.description}
                  onChange={handleFormChange}
                  className={`w-full p-2 border rounded-lg ${formErrors.description ? 'border-red-500' : 'border-gray-300'}`}
                />
                {formErrors.description && <p className="text-red-500 text-sm mt-1">{formErrors.description}</p>}
              </div>
              
              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={closeModals}
                  className="bg-gray-300 text-gray-800 font-bold py-2 px-5 rounded-lg hover:bg-gray-400 transition"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  className="bg-blue-600 text-white font-bold py-2 px-5 rounded-lg hover:bg-blue-700 transition"
                >
                  {isEditing ? "Lưu thay đổi" : "Thêm"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* --- MODAL XÁC NHẬN XÓA (Không thay đổi) --- */}
      {showConfirmDelete && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 p-4">
          <div className="bg-white p-6 rounded-lg shadow-xl w-full max-w-sm">
            <h3 className="text-xl font-bold mb-4">Bạn có chắc chắn?</h3>
            <p className="text-gray-700 mb-5">
              Bạn có muốn xóa sản phẩm "{productToDelete?.title}"? Hành động này không thể hoàn tác.
            </p> 
            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={closeModals}
                className="bg-gray-300 text-gray-800 font-bold py-2 px-5 rounded-lg hover:bg-gray-400 transition"
              >
                Hủy
              </button>
              <button
                type="button"
                onClick={confirmDelete}
                className="bg-red-500 text-white font-bold py-2 px-5 rounded-lg hover:bg-red-600 transition"
              >
                Xác nhận Xóa
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default Trang4;