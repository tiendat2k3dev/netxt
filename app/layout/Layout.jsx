import Header from "./Header";
import Sider from "./Sider";
import Footer from "./Footer";

const Layout = ({ children }) => {
  return (
    <div className="app-shell container-fluid min-vh-100 p-3 d-flex flex-column gap-3">
      <Header />

      <div className="row flex-grow-1 g-3">
        <div className="col-md-3 d-flex">
          <Sider />
        </div>
        <div className="col-md-9 d-flex">
          <main className="layout-content flex-grow-1">{children}</main>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Layout;
