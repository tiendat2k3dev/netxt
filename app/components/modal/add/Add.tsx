"use client";

import { useState } from "react";

interface Category {
  id: number;
  name: string;
}

interface ProductType {
  id: number;
  name: string;
  price: number;
  category?: Category;
}

interface AddProps {
  show: boolean;
  close: () => void;
  onAdd: (product: ProductType) => void;
}

const Add = ({ show, close, onAdd }: AddProps) => {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [categoryId, setCategoryId] = useState("");

  // Dữ liệu danh mục giả
  const categories: Category[] = [
    {
      id: 1,
      name: "Điện thoại",
    },
    {
      id: 2,
      name: "Laptop",
    },
    {
      id: 3,
      name: "Máy tính bảng",
    },
  ];

  const handleSubmit = () => {
    // Tìm category
    const category = categories.find((item) => String(item.id) === categoryId);

    // Tạo product mới
    const newProduct: ProductType = {
      id: Date.now(),
      name: name,
      price: Number(price),
      category: category,
    };

    // Gửi product về Product.tsx
    onAdd(newProduct);

    // Reset form
    setName("");
    setPrice("");
    setCategoryId("");
  };

  if (!show) {
    return null;
  }

  return (
    <>
      {/* Background */}
      <div className="modal-backdrop fade show"></div>

      {/* Modal */}
      <div className="modal fade show d-block" tabIndex={-1} role="dialog">
        <div className="modal-dialog">
          <div className="modal-content">
            {/* Header */}
            <div className="modal-header">
              <h5 className="modal-title">Thêm sản phẩm mới</h5>

              <button
                type="button"
                className="btn-close"
                onClick={close}
              ></button>
            </div>

            {/* Body */}
            <div className="modal-body">
              {/* Tên sản phẩm */}
              <div className="mb-3">
                <label className="form-label">Tên sản phẩm</label>

                <input
                  type="text"
                  className="form-control"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Nhập tên sản phẩm"
                />
              </div>

              {/* Giá */}
              <div className="mb-3">
                <label className="form-label">Giá</label>

                <input
                  type="number"
                  className="form-control"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  placeholder="Nhập giá"
                />
              </div>

              {/* Danh mục */}
              <div className="mb-3">
                <label className="form-label">Danh mục</label>

                <select
                  className="form-select"
                  value={categoryId}
                  onChange={(e) => setCategoryId(e.target.value)}
                >
                  <option value="">-- Chọn danh mục --</option>

                  {categories.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Footer */}
            <div className="modal-footer">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={close}
              >
                Huỷ
              </button>

              <button
                type="button"
                className="btn btn-primary"
                onClick={handleSubmit}
              >
                Thêm
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Add;
