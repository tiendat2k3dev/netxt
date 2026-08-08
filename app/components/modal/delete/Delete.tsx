"use client";

import React from "react";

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

interface DeleteProps {
  show: boolean;
  close: () => void;
  product: ProductType | null;
  onDelete: (productId: number) => void;
}

const Delete = ({ show, close, product, onDelete }: DeleteProps) => {
  const handleDelete = () => {
    if (!product) {
      return;
    }

    // Gửi id sản phẩm lên Product.tsx
    onDelete(product.id);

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
              <h5 className="modal-title">Xóa sản phẩm</h5>

              <button
                type="button"
                className="btn-close"
                onClick={close}
              ></button>
            </div>

            {/* Body */}
            <div className="modal-body">
              <span>
                Bạn có muốn xóa sản phẩm <strong>{product.name}</strong>?
              </span>
            </div>

            {/* Footer */}
            <div className="modal-footer">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={close}
              >
                Close
              </button>

              <button
                type="button"
                className="btn btn-danger"
                onClick={handleDelete}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Delete;
