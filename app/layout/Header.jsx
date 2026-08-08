"use client";

import { useRouter } from "next/navigation";

const Header = () => {
  const router = useRouter();

  const handleLogout = () => {
    router.push("/");
  };

  return (
    <header className="bg-primary text-white">
      <div className="d-flex justify-content-between align-items-center p-3">
        {/* ===== Logo bên trái ===== */}
        <h4 className="m-0 fw-bold">Product Management</h4>

        {/* ===== Thông tin người dùng bên phải ===== */}
        <div className="d-flex align-items-center">
          <span className="me-3">
            👋 Xin chào, <strong>Admin</strong>
          </span>

          <button
            type="button"
            className="btn btn-light btn-sm"
            onClick={handleLogout}
          >
            Đăng xuất
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
