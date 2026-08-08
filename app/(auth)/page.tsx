const Login = () => {
  return (
    <div className="container d-flex justify-content-center align-items-center min-vh-100">
      <div className="card shadow p-4" style={{ width: "400px" }}>
        {/* Tiêu đề */}
        <div className="text-center mb-4">
          <h2>Login</h2>
        </div>

        {/* Form đăng nhập */}
        <form>
          {/* Username */}
          <div className="mb-3">
            <label htmlFor="username" className="form-label">
              Username
            </label>

            <input
              id="username"
              name="username"
              type="text"
              className="form-control"
              placeholder="Nhập username"
            />
          </div>

          {/* Password */}
          <div className="mb-3">
            <label htmlFor="password" className="form-label">
              Password
            </label>

            <input
              id="password"
              name="password"
              type="password"
              className="form-control"
              placeholder="Nhập password"
            />
          </div>

          {/* Nút đăng nhập */}
          <button type="button" className="btn btn-primary w-100">
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
