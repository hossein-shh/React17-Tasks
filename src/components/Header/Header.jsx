import { NavLink } from "react-router";

import logoIcon from "../../assets/logo-icon.png";
import logoText from "../../assets/logo-text.png";
import "./Header.css";

function Header() {
  return (
    <header className="app-header">
      {/* لوگو: آیکون (راست) + نوشته جیب‌تو */}
      <div className="logo">
        <img className="logo-icon" src={logoIcon} alt="" />
        <img className="logo-text" src={logoText} alt="جیب‌تو" />
      </div>

      {/* NavLink خودش به لینک فعال کلاس active اضافه می کند */}
      <nav className="nav">
        <NavLink to="/dashboard" className="nav-link">
          داشبورد
        </NavLink>
        <NavLink to="/expenses" className="nav-link">
          لیست هزینه‌ها
        </NavLink>
      </nav>
    </header>
  );
}

export default Header;
