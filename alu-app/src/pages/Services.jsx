import "./Services.css";
import { useNavigate } from "react-router-dom";

export default function Services() {
  const navigate = useNavigate();

  return (
    <div className="services">

      {/* Hero */}
      <section className="services-hero">
        <h1>บริการของเรา</h1>
        <p>ผู้เชี่ยวชาญด้านงานอลูมิเนียมครบวงจร คุณภาพมาตรฐาน มืออาชีพ</p>
      </section>

      {/* Service Cards */}
      <section className="services-list">
        <div className="service-card">
          <h3>ติดตั้งประตู-หน้าต่างอลูมิเนียม</h3>
          <p>แข็งแรง ทนทาน ดีไซน์ทันสมัย เหมาะกับบ้านและอาคาร</p>
        </div>

        <div className="service-card">
          <h3>ติดตั้งกระจก Tempered</h3>
          <p>กระจกนิรภัย มาตรฐานโรงงาน ปลอดภัย ใช้งานได้ยาวนาน</p>
        </div>

        <div className="service-card">
          <h3>งานสั่งทำพิเศษ</h3>
          <p>ออกแบบและผลิตตามความต้องการของลูกค้าโดยเฉพาะ</p>
        </div>
      </section>
    </div>
  );
}
