import { useNavigate } from "react-router-dom";
import "./Contact.css";
import alupic from "../assets/alupic.png";
import location from "../assets/location.png";
import placeholder from "../assets/placeholder.png";
import store4 from "../assets/store4.png";

export default function Contact() {
  const navigate = useNavigate();

  return (
    <div className="contact">
      <div className="content">
        <section className="header">
          <img src={alupic} className="header-pic"></img>
          <div className="header-text">
            <h1 className="header-en">Contact Us</h1>
            <h1 className="header-th">ติดต่อเรา</h1>
          </div>
        </section>

        <section className="location">
          <img src={location} className="location-img"></img>
          <div>
            <h1>84/2 หมู่.2 ต.สิงห์ อ.บางระจัน จ.สิงห์บุรี 16130</h1>
            <h1 style={{color:"#F8970E"}}>โทร. 081-812-1255</h1>
          </div>
        </section>

        <div className="line"></div>

        <section className="content-2">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d963.992378647088!2d100.32575191091559!3d14.88298299536315!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x30e1f5377b4bbc61%3A0xe6792ee9fc9efd3f!2z4LiBLuC4geC4tOC4iOC4o-C4uOC5iOC4h-C5gOC4o-C4t-C4reC4hw!5e0!3m2!1sth!2sth!4v1766565852185!5m2!1sth!2sth"
            width="70%"
            height="550"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          >
            {" "}
          </iframe>
          <div className="place-box">
            <div className="place-link">
              <img src={placeholder} style={{ width: 50 }}></img>
              <a
                href="https://maps.app.goo.gl/nX2tynZzHnEeeQsD8"
                target="_blank"
                rel="noopener nonreferrer"
                style={{ fontSize: 25 }}
              >
                https://maps.app.goo.gl/nX2tynZzHnEeeQsD8
              </a>
            </div>
            <img src={store4} className="place-img"></img>
          </div>
        </section>
      </div>
    </div>
  );
}
