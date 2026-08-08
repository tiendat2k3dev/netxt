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

interface EditProps {
  show: boolean;
  close: () => void;
  product: ProductType | null;
  onEdit: (product: ProductType) => void;
}

const Edit = ({ show, close, product, onEdit }: EditProps) => {
  const [name, setName] = useState(product?.name ?? "");
  const [price, setPrice] = useState(product ? String(product.price) : "");
  const [categoryId, setCategoryId] = useState(
    product?.category?.id ? String(product.category.id) : "",
  );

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
    if (!product) {
      return;
    }

    const trimmedName = name.trim();
    const nextPrice = Number(price);

    if (!trimmedName || Number.isNaN(nextPrice) || nextPrice < 0) {
      return;
    }

    // Tìm category
    const category = categories.find((item) => String(item.id) === categoryId);

    // Tạo product đã sửa
    const updatedProduct: ProductType = {
      ...product,
      name: trimmedName,
      price: nextPrice,
      category: category ?? product.category,
    };

    console.log("Product sau khi sửa:", updatedProduct);

    // Gửi product đã sửa về Product
    onEdit(updatedProduct);

    // Đóng modal
    close();
  };

  if (!show || !product) {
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
              <h5 className="modal-title">Sửa sản phẩm</h5>

              <button
                type="button"
                className="btn-close"
                onClick={close}
              ></button>
            </div>

            {/* Body */}
            <div className="modal-body">
              {/* Tên */}
              <div className="mb-3">
                <label className="form-label">Tên sản phẩm</label>

                <input
                  type="text"
                  className="form-control"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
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
                    <option key={item.id} value={String(item.id)}>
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
                Cập nhật
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Edit;
