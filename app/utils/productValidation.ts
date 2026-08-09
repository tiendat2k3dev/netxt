import * as Yup from "yup";

const productValidation = Yup.object({
  name: Yup.string().required("Vui lòng nhập tên sản phẩm"),

  price: Yup.number()
    .typeError("Giá phải là số")
    .positive("Giá phải lớn hơn 0")
    .required("Vui lòng nhập giá"),

  categoryId: Yup.string().required("Vui lòng chọn danh mục"),
});

export default productValidation;
