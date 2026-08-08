"use client";

import { useState } from "react";

import Add from "../../components/modal/add/Add";
import Edit from "../../components/modal/edit/Edit";
import Delete from "@/app/components/modal/delete/Delete";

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

const Product = () => {
  const table = ["STT", "Name", "Price", "Danh mục", "Action"];

  // ==================================================
  // PRODUCTS
  // ==================================================

  const [products, setProducts] = useState<ProductType[]>([
    {
      id: 1,
      name: "iPhone 15",
      price: 20000000,
      category: {
        id: 1,
        name: "Điện thoại",
      },
    },
    {
      id: 2,
      name: "Samsung S24",
      price: 18000000,
      category: {
        id: 1,
        name: "Điện thoại",
      },
    },
    {
      id: 3,
      name: "Xiaomi 14",
      price: 15000000,
      category: {
        id: 1,
        name: "Điện thoại",
      },
    },
  ]);

  // ==================================================
  // ADD
  // ==================================================

  const [showAddModal, setShowAddModal] = useState(false);

  // Mở modal Add
  const handleAddClick = () => {
    setShowAddModal(true);
  };

  // Đóng modal Add
  const closeAddModal = () => {
    setShowAddModal(false);
  };

  // Thêm product
  const handleAddProduct = (newProduct: ProductType) => {
    setProducts((prev) => [...prev, newProduct]);

    setShowAddModal(false);
  };

  // ==================================================
  // EDIT
  // ==================================================

  const [showEditModal, setShowEditModal] = useState(false);

  const [editProduct, setEditProduct] = useState<ProductType | null>(null);

  // Click Edit
  const handleEditClick = (product: ProductType) => {
    setEditProduct(product);
    setShowEditModal(true);
  };

  // Đóng Edit
  const closeEditModal = () => {
    setShowEditModal(false);
    setEditProduct(null);
  };

  // Cập nhật product
  const handleEditProduct = (updatedProduct: ProductType) => {
    setProducts((prev) =>
      prev.map((product) =>
        product.id === updatedProduct.id ? updatedProduct : product,
      ),
    );

    setShowEditModal(false);
    setEditProduct(null);
  };

  // ==================================================
  // DELETE
  // ==================================================

  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const [deleteProduct, setDeleteProduct] = useState<ProductType | null>(null);

  // Click Delete
  const handleDeleteClick = (product: ProductType) => {
    setDeleteProduct(product);
    setShowDeleteModal(true);
  };

  // Đóng Delete
  const closeDeleteModal = () => {
    setShowDeleteModal(false);
    setDeleteProduct(null);
  };

  // Xóa product
  const handleDeleteProduct = (productId: number) => {
    setProducts((prev) => prev.filter((product) => product.id !== productId));

    setShowDeleteModal(false);
    setDeleteProduct(null);
  };

  // ==================================================
  // RETURN
  // ==================================================

  return (
    <div className="container-fluid">
      {/* ================= HEADER ================= */}

      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Product Management</h2>

        <button className="btn btn-primary" onClick={handleAddClick}>
          Add Product
        </button>
      </div>

      {/* ================= SEARCH ================= */}

      <div className="mb-3">
        <div className="input-group">
          <input
            type="text"
            className="form-control"
            placeholder="Search product..."
          />

          <button className="btn btn-primary">Search</button>
        </div>
      </div>

      {/* ================= TABLE ================= */}

      <table className="table table-bordered table-hover">
        <thead className="table-dark">
          <tr>
            {table.map((item, index) => (
              <th key={index}>{item}</th>
            ))}
          </tr>
        </thead>

        <tbody>
          {products.length > 0 ? (
            products.map((product, index) => (
              <tr key={product.id}>
                {/* STT */}
                <td>{index + 1}</td>

                {/* Name */}
                <td>{product.name}</td>

                {/* Price */}
                <td>{product.price.toLocaleString("vi-VN")} VNĐ</td>

                {/* Category */}
                <td>{product.category?.name}</td>

                {/* Action */}
                <td>
                  {/* EDIT */}
                  <button
                    className="btn btn-warning btn-sm me-2"
                    onClick={() => handleEditClick(product)}
                  >
                    Edit
                  </button>

                  {/* DELETE */}
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => handleDeleteClick(product)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={5} className="text-center">
                No products found.
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {/* ================= ADD ================= */}

      <Add show={showAddModal} close={closeAddModal} onAdd={handleAddProduct} />

      {/* ================= EDIT ================= */}

      <Edit
        key={editProduct?.id ?? "empty"}
        show={showEditModal}
        close={closeEditModal}
        product={editProduct}
        onEdit={handleEditProduct}
      />

      {/* ================= DELETE ================= */}

      <Delete
        show={showDeleteModal}
        close={closeDeleteModal}
        product={deleteProduct}
        onDelete={handleDeleteProduct}
      />
    </div>
  );
};

export default Product;
