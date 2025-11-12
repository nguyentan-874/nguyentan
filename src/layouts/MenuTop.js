import React from "react";
// 1. IMPORT Link (cho link nội bộ)
import { Link } from "react-router-dom";
// 2. IMPORT useCart (để đếm giỏ hàng)
import { useCart } from "../CartContext";

const MenuTop = () => {
  // 3. Lấy giỏ hàng và đếm số lượng
  const { cart } = useCart();
  const totalItems = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <div className="menu_top w-full p-4 text-gray-700">
      <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 list-none m-0 p-0">
        
        {/* === LINK NỘI BỘ (DÙNG <Link>) === */}
        <li className="whitespace-nowrap">
          <Link to="/trang1" className="hover:text-blue-600 transition-colors">Trang 1</Link>
        </li>
        <li className="whitespace-nowrap">
          <Link to="/trang3" className="hover:text-blue-600 transition-colors">Trang 3</Link>
        </li>
        <li className="whitespace-nowrap">
          <Link to="/trang4" className="hover:text-blue-600 transition-colors">Trang 4</Link>
        </li>
        <li className="whitespace-nowrap">
          <Link to="/trang5" className="hover:text-blue-600 transition-colors">Trang 5</Link>
        </li>

        {/* === 4. SỬA GIỎ HÀNG === */}
        {/* - Đổi <a> thành <Link>
            - Đổi href="..." thành to="..."
            - Xóa target="_blank" và rel="..."
        */}
        <li className="whitespace-nowrap relative">
          <Link 
            to="/gio-hang" 
            className="flex items-center font-bold text-blue-600 hover:text-blue-800 transition-colors"
          >
            {/* Icon Giỏ hàng (SVG) */}
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 mr-1">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007Z" />
            </svg>
            
            {/* Số lượng (Badge) */}
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </Link>
        </li>

        {/* === LINK BÊN NGOÀI (GIỮ NGUYÊN <a>) === */}
        <li className="whitespace-nowrap">
          <a target="_blank" rel="noopener noreferrer" href="/trang2" className="hover:text-blue-600 transition-colors">
            Trang 2
          </a>
        </li>
        <li className="whitespace-nowrap">
          <a
            target="_blank"
            rel="noopener noreferrer"
            href="https://giadinh.edu.vn/de-an-tuyen-sinh-truong-dai-hoc-gia-dinh-nam-2024"
            className="hover:text-blue-600 transition-colors"
          >
            Đề án TS
          </a>
        </li>
        {/* ... (các link còn lại của bạn) ... */}
        <li className="whitespace-nowrap">
          <Link to="/lien-he" className="hover:text-blue-600 transition-colors">Liên hệ</Link>
        </li>
      </ul>
    </div>
  );
};
export default MenuTop;