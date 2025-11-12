import { Outlet } from "react-router-dom";
import "./assets/css/layout.css";
import "./assets/css/fonts.css";
import MenuTop from "./layouts/MenuTop";
import MenuBox from "./layouts/MenuBox";
import Footer from "./layouts/Footer";

const Layout = () => {
  return (
 
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      
      <header id="header" style={{ minHeight: 169 }}>
        <div className="header_top">
          <div className="container_main">
            <MenuTop />
          </div>
        </div>

        <div id="main_menu"></div>

        <div className="header">
          <div className="container_main">
            <div className="logo">
              <a href="/">
                <img
                  src="https://giadinh.edu.vn/upload/photo/logogdu-02-5690.png"
                  alt="Logo"
                />
              </a>
            </div>

            <div id="main_menu">
              <MenuBox />
            </div>
          </div>
        </div>
      </header>

      <div className="news-home" style={{ flexGrow: 1 }}>
        <div className="container_main">
          <Outlet />
        </div>
      </div>

      <Footer />

    </div>
  );
};

export default Layout;