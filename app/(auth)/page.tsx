"use client";

import { Formik, Form, Field, ErrorMessage } from "formik";
import validationSchema from "../utils/loginValidation";
import { useRouter } from "next/navigation";

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Login = () => {
  const router = useRouter();

  // // =========================
  // // Validation bằng Yup
  // // =========================
  // const validationSchema = Yup.object({
  //   username: Yup.string().required("Vui lòng nhập username"),

  //   password: Yup.string().required("Vui lòng nhập password"),
  // });

  // =========================
  // Xử lý đăng nhập
  // =========================
  const handleLogin = (values: { username: string; password: string }) => {
    if (values.username === "admin" && values.password === "123456") {
      // Đăng nhập thành công
      router.push("/home");
    } else {
      // Sai tài khoản hoặc mật khẩu
      toast.error("Sai tài khoản hoặc mật khẩu!");
    }
  };

  return (
    <>
      <div
        className="d-flex justify-content-center align-items-center"
        style={{ minHeight: "100vh" }}
      >
        <div className="card shadow p-4" style={{ width: "400px" }}>
          {/* Tiêu đề */}
          <h2 className="text-center mb-4">Login</h2>

          {/* Formik */}
          <Formik
            initialValues={{
              username: "",
              password: "",
            }}
            validationSchema={validationSchema}
            onSubmit={handleLogin}
          >
            <Form>
              {/* Username */}
              <div className="mb-3">
                <label htmlFor="username" className="form-label">
                  Username
                </label>

                <Field
                  id="username"
                  name="username"
                  type="text"
                  className="form-control"
                  placeholder="Nhập username"
                />

                <ErrorMessage
                  name="username"
                  component="div"
                  className="text-danger mt-1"
                />
              </div>

              {/* Password */}
              <div className="mb-3">
                <label htmlFor="password" className="form-label">
                  Password
                </label>

                <Field
                  id="password"
                  name="password"
                  type="password"
                  className="form-control"
                  placeholder="Nhập password"
                />

                <ErrorMessage
                  name="password"
                  component="div"
                  className="text-danger mt-1"
                />
              </div>

              {/* Button */}
              <button type="submit" className="btn btn-primary w-100">
                Login
              </button>
            </Form>
          </Formik>
        </div>
      </div>

      {/* Toast */}
      <ToastContainer position="top-right" />
    </>
  );
};

export default Login;
