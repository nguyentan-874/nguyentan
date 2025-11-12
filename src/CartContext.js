import React, { createContext, useState, useContext, useEffect } from "react";

const CartContext = createContext();

// === BƯỚC 1: HÀM ĐỌC GIỎ HÀNG TỪ LOCALSTORAGE ===
// Hàm này sẽ chạy 1 lần duy nhất khi ứng dụng tải
const getInitialCart = () => {
  try {
    // Lấy giỏ hàng đã lưu (dưới dạng string)
    const savedCart = localStorage.getItem('myAppCart');
    // Chuyển string về lại array/object
    return savedCart ? JSON.parse(savedCart) : [];
  } catch (error) {
    // Nếu có lỗi (ví dụ: dữ liệu hỏng), trả về giỏ hàng rỗng
    console.error("Lỗi khi đọc giỏ hàng từ localStorage:", error);
    return [];
  }
};

export const CartProvider = ({ children }) => {
  // === BƯỚC 2: DÙNG HÀM TRÊN LÀM STATE BAN ĐẦU ===
  // Thay vì useState([]), chúng ta dùng useState(getInitialCart)
  const [cart, setCart] = useState(getInitialCart);
  
  const [toast, setToast] = useState(null);

  // === BƯỚC 3: TỰ ĐỘNG LƯU VÀO LOCALSTORAGE KHI GIỎ HÀNG THAY ĐỔI ===
  useEffect(() => {
    // Bất cứ khi nào state `cart` thay đổi...
    // ...lưu phiên bản mới (đã chuyển thành string) vào localStorage
    localStorage.setItem('myAppCart', JSON.stringify(cart));
  }, [cart]); // Dependency array: [cart]

  // === CÁC HÀM CÒN LẠI GIỮ NGUYÊN ===
  // (Vì chúng tự động cập nhật 'cart', nên 'useEffect' ở trên sẽ tự chạy)

  const showToast = (message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 3000);
  };

  const addToCart = (productToAdd) => {
    setCart((prevCart) => {
      const existingProduct = prevCart.find((item) => item.id === productToAdd.id);
      if (existingProduct) {
        return prevCart.map((item) =>
          item.id === productToAdd.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [...prevCart, { ...productToAdd, quantity: 1 }];
      }
    });
    showToast("Đã thêm vào giỏ hàng!", "success");
  };

  const removeFromCart = (productId) => {
    setCart((prevCart) => {
      return prevCart.filter((item) => item.id !== productId);
    });
    showToast("Đã xóa sản phẩm.", "error");
  };

  const updateQuantity = (productId, amount) => {
     setCart((prevCart) => {
       return prevCart.map(item => {
         if (item.id === productId) {
           const newQuantity = item.quantity + amount;
           return { ...item, quantity: newQuantity };
         }
         return item;
       }).filter(item => item.quantity > 0);
     });
  };

  const clearCart = () => {
    setCart([]);
    // (useEffect cũng sẽ tự động lưu giỏ hàng rỗng)
  };

  return (
    <CartContext.Provider 
      value={{ 
        cart, 
        addToCart, 
        removeFromCart, 
        updateQuantity, 
        clearCart,
        toast, 
        showToast 
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  return useContext(CartContext);
};