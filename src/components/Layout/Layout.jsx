import { Outlet } from "react-router";

import Header from "../Header/Header.jsx";
import "./Layout.css";

function Layout() {
  return (
    <>
      <Header />

      {/* محتوای صفحه فرزند اینجا رندر می شود */}
      <main className="app-main">
        <Outlet />
      </main>
    </>
  );
}

export default Layout;
