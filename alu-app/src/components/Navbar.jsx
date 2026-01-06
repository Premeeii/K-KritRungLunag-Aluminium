import { Link } from "react-router-dom";
import "./Navbar.css";
import logo from "../assets/logo.png";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-logo">
        <Link to={"/"}>
          <img src={logo} width={250}></img>
        </Link>
      </div>

      <ul className="nav-menu">
        <li className="nav-text">
          <Link to="/">หน้าแรก</Link>
        </li>
        <li className="nav-text">
          <Link to="/services">บริการ</Link>
        </li>
        <li className="nav-text">
          <Link to="/portfolio">ผลงาน</Link>
        </li>
        <li className="nav-text">
          <Link to="/contact">ติดต่อเรา</Link>
        </li>
      </ul>
    </nav>
  );
}
