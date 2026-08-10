import api from "../lib/axiosClient";
import type { Category, ProductType } from "../types/product";

// Lấy tất cả sản phẩm
export async function getAll(): Promise<ProductType[]> {
  try {
    const res = await api.get<ProductType[]>("/products");

    return res.data;
  } catch (e) {
    console.log(e);
  }

  return [];
}

// Thêm sản phẩm
export async function addNew(product: ProductType): Promise<boolean> {
  try {
    const res = await api.post("/products", product);

    return res.status === 201;
  } catch (e) {
    console.log(e);
  }

  return false;
}

// Xóa sản phẩm theo id
export async function deleteById(id: number): Promise<boolean> {
  try {
    const res = await api.delete(`/products/${id}`);

    return res.status === 200;
  } catch (e) {
    console.log(e);
  }

  return false;
}

// Tìm sản phẩm theo id
export async function findById(id: number): Promise<ProductType | null> {
  try {
    const res = await api.get<ProductType>(`/products/${id}`);

    return res.data;
  } catch (e) {
    console.log(e);
  }

  return null;
}

// Lấy danh sách category
export async function getCategories(): Promise<Category[]> {
  try {
    const res = await api.get<Category[]>("/categories");

    return res.data;
  } catch (e) {
    console.log(e);
  }

  return [];
}

// Cập nhật sản phẩm
export async function updateProduct(
  id: number,
  product: ProductType,
): Promise<boolean> {
  try {
    const res = await api.put(`/products/${id}`, product);

    return res.status === 200;
  } catch (e) {
    console.log(e);
  }

  return false;
}

// Tìm kiếm sản phẩm
export async function search(keyword: string): Promise<ProductType[]> {
  try {
    const res = await api.get<ProductType[]>("/products");

    return res.data.filter((product) =>
      product.name.toLowerCase().includes(keyword.toLowerCase()),
    );
  } catch (e) {
    console.log(e);
  }

  return [];
}
