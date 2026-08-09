"use client";

import { Formik, Form, Field, ErrorMessage } from "formik";
import productValidation from "../../../utils/productValidation";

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

  if (!show || !product) {
    return null;
  }

  const handleSubmit = (values: {
    name: string;
    price: string;
    categoryId: string;
  }) => {
    // Tìm category
    const category = categories.find(
      (item) => String(item.id) === values.categoryId,
    );

    // Tạo product đã sửa
    const updatedProduct: ProductType = {
      ...product,
      name: values.name.trim(),
      price: Number(values.price),
      category: category ?? product.category,
    };

    console.log("Product sau khi sửa:", updatedProduct);

    // Gửi product đã sửa về Product.tsx
    onEdit(updatedProduct);

    // Đóng modal
    close();
  };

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

            {/* Formik */}
            <Formik
              enableReinitialize
              initialValues={{
                name: product.name,
                price: String(product.price),
                categoryId: product.category?.id
                  ? String(product.category.id)
                  : "",
              }}
              validationSchema={productValidation}
              onSubmit={handleSubmit}
            >
              <Form>
                {/* Body */}
                <div className="modal-body">
                  {/* Tên */}
                  <div className="mb-3">
                    <label htmlFor="name" className="form-label">
                      Tên sản phẩm
                    </label>

                    <Field
                      id="name"
                      name="name"
                      type="text"
                      className="form-control"
                      placeholder="Nhập tên sản phẩm"
                    />

                    <ErrorMessage
                      name="name"
                      component="div"
                      className="text-danger mt-1"
                    />
                  </div>

                  {/* Giá */}
                  <div className="mb-3">
                    <label htmlFor="price" className="form-label">
                      Giá
                    </label>

                    <Field
                      id="price"
                      name="price"
                      type="number"
                      className="form-control"
                      placeholder="Nhập giá"
                    />

                    <ErrorMessage
                      name="price"
                      component="div"
                      className="text-danger mt-1"
                    />
                  </div>

                  {/* Danh mục */}
                  <div className="mb-3">
                    <label htmlFor="categoryId" className="form-label">
                      Danh mục
                    </label>

                    <Field
                      as="select"
                      id="categoryId"
                      name="categoryId"
                      className="form-select"
                    >
                      <option value="">-- Chọn danh mục --</option>

                      {categories.map((item) => (
                        <option key={item.id} value={String(item.id)}>
                          {item.name}
                        </option>
                      ))}
                    </Field>

                    <ErrorMessage
                      name="categoryId"
                      component="div"
                      className="text-danger mt-1"
                    />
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

                  <button type="submit" className="btn btn-primary">
                    Cập nhật
                  </button>
                </div>
              </Form>
            </Formik>
          </div>
        </div>
      </div>
    </>
  );
};

export default Edit;
