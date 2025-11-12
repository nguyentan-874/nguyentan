import React, { useState, useEffect } from "react";

const Trang3 = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await fetch("https://fakestoreapi.com/users");
        if (!response.ok) {
          throw new Error("Không thể tải dữ liệu người dùng");
        }
        const data = await response.json(); 
        setUsers(data);
      } catch (err) {
        setError(err); 
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  // Logic lọc (không đổi)
  const filteredUsers = users.filter((user) => {
    const fullName = `${user.name.firstname} ${user.name.lastname}`;
    return fullName.toLowerCase().includes(searchTerm.toLowerCase());
  });

  // --- GIAO DIỆN (RENDER) ---

  if (loading) {
    return (
      <div className="p-5 text-center text-lg font-semibold">
        Đang tải danh sách người dùng...
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-5 text-center text-red-600">
        <h2 className="text-2xl font-bold mb-4">Lỗi khi tải dữ liệu!</h2>
        <p>{error.message}</p>
      </div>
    );
  }

  return (
    // Sử dụng class Tailwind (giống Trang 4/5)
    <div className="p-5 bg-gray-50 min-h-screen">
      <h2 className="text-3xl font-bold text-center mb-6 text-gray-800">
         Danh sách Người dùng (từ API) Fake
      </h2>

      {/* Ô TÌM KIẾM (dùng class Tailwind) */}
      <div className="max-w-6xl mx-auto mb-6 p-4 bg-white rounded-lg shadow">
        <input
          type="text"
          placeholder="Tìm theo tên..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          // Class giống hệt ô tìm kiếm ở Trang 4/5
          className="w-full p-2 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* GRID HIỂN THỊ (dùng class Tailwind) */}
      <div
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 max-w-6xl mx-auto"
      >
        {filteredUsers.map((user) => {
          const avatarUrl = `https://ui-avatars.com/api/?name=${user.name.firstname}+${user.name.lastname}&background=random&color=fff`;

          return (
            // THẺ (CARD) (dùng class Tailwind)
            <div
              key={user.id}
              className="bg-white border border-gray-200 rounded-lg shadow-md overflow-hidden text-center p-4 transition-transform duration-300 ease-in-out hover:shadow-xl hover:-translate-y-1"
            >
              {/* Ảnh Avatar (dùng class Tailwind) */}
              <img
                src={avatarUrl}
                alt={`${user.name.firstname} ${user.name.lastname}`}
                className="w-20 h-20 rounded-full mb-3 border-2 border-gray-200 mx-auto" // mx-auto để căn giữa
              />

              {/* Tên User (dùng class Tailwind) */}
              <h3 className="text-lg font-semibold text-blue-700 mb-2 truncate">
                {user.name.firstname} {user.name.lastname}
              </h3>
              {/* Thông tin (dùng class Tailwind) */}
              <p className="text-sm text-gray-600 truncate">
                <strong>Email:</strong> {user.email}
              </p>
              <p className="text-sm text-gray-600 truncate">
                <strong>Phone:</strong> {user.phone}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Trang3;