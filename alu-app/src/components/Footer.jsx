import "./Footer.css";
import logo from "../assets/logo.png";
import facebook from "../assets/facebook.png";
import tel from "../assets/call.png";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Logo + Company */}
        <div className="footer-section">
          <img src={logo} alt="Krit Rungluang Logo" className="footer-logo" />
        </div>

        {/* Contact Info */}
        <div className="footer-section">
          <h4>ที่อยู่</h4>
          <p>
            84/2 หมู่.3 ต.สิงห์
            <br/>
            อ.บางระจัน จังหวัดสิงห์บุรี 16130
          </p>
        </div>
        <div className="footer-section">
          <h4>ช่องทางการติดต่อ</h4>
          <a
            href="https://www.facebook.com/suph.vks.chokh.thn.thrn"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              src={facebook}
              alt="Facebook Logo"
              style={{ width: 30, height: 30 }}
            />
          </a>
          <span
            style={{
              fontWeight: "bold",
              position: "absolute",
              marginLeft: 10,
              marginTop: 3,
            }}
          >
            ศุภฤกษ์ โชคธนธรณ์
          </span>
          <p>
            <img src={tel} style={{ width: 30, height: 30 }}></img>
            <span
              style={{
                fontWeight: "bold",
                position: "absolute",
                marginLeft: 10,
                marginTop: 3,
              }}
            >
              081-812-1255
            </span>
          </p>
        </div>
      </div>

      {/* Bottom */}
      <div className="footer-bottom">
        © {new Date().getFullYear()} KRIT RUNGLUANG. All rights reserved.
      </div>
    </footer>
  );
}
