import "./styles.css";
//@ts-ignore
import Home from "./Home";
//@ts-ignore
import Layout from "./Layout";
//@ts-ignore
import Trang1 from "./Trang1";
// @ts-ignore
import Trang2 from "./Trang2";
// @ts-ignore
import Trang3 from "./Trang3";
// @ts-ignore
import Trang4 from "./Trang4";
// @ts-ignore
import Trang5 from "./Trang5"; 
// @ts-ignore
import ListProduct from "./ListProduct.js";
// @ts-ignore
import ListProducts_SP from "./ListProducts_SP.js";
//@ts-ignore
import Chitietsanpham from "./Chitietsanpham";

// === 1. IMPORT CÁC FILE CÒN THIẾU ===
//@ts-ignore
import { CartProvider } from "./CartContext";
//@ts-ignore
import GioHang from "./GioHang";
//@ts-ignore
import Toast from "./Toast"; // Component thông báo

import { BrowserRouter, Routes, Route } from "react-router-dom";

export default function App() {
  return (
    // === 2. BỌC TOÀN BỘ ỨNG DỤNG BẰNG <CartProvider> ===
    <CartProvider>
      <BrowserRouter>
        
        {/* 3. THÊM <Toast /> ĐỂ HIỂN THỊ THÔNG BÁO */}
        <Toast /> 

        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<ListProducts_SP />} />
            <Route path="trang1" element={<Trang1 />} />
            <Route path="trang2" element={<Trang2 />} />
            <Route path="trang3" element={<Trang3 />} />
            <Route path="trang4" element={<Trang4 />} />
            <Route path="trang5" element={<Trang5 />} /> 
            
            {/* 4. THÊM ROUTE CHO GIỎ HÀNG */}
            <Route path="gio-hang" element={<GioHang />} />
            
            <Route path="sanpham/:id" element={<Chitietsanpham />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </CartProvider>
  );
}