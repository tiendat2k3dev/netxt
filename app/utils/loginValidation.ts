import * as Yup from "yup";

const validationSchema = Yup.object({
  username: Yup.string().required("Vui lòng nhập username"),

  password: Yup.string().required("Vui lòng nhập password"),
});

export default validationSchema;
