import { useNavigate } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css/pagination";
import "swiper/css";
import "./FirstPage.css";
import firsthead from "../assets/firstpage-h.png";
import slide2 from "../assets/slide2.png";
import slide3 from "../assets/slide3.png";
import store2 from "../assets/store2.jpg";
import store3 from "../assets/store3.jpg";

export default function FirstPage() {
  const navigate = useNavigate();

  return (
    <div className="firstpage">
      <header className="home-header">
        <Swiper
          modules={[Autoplay, Pagination]}
          autoplay={{ delay: 4000 }}
          pagination={{ clickable: true }}
          loop
        >
          {/* Slide 1 */}
          <SwiperSlide>
            <div className="slide slide-dark">
              <img src={firsthead}></img>
            </div>
          </SwiperSlide>

          {/* Slide 2 */}
          <SwiperSlide>
            <div className="slide slide-blue">
              <img src={slide2}></img>
            </div>
          </SwiperSlide>

          {/* Slide 3 */}
          <SwiperSlide>
            <div className="slide slide-light">
              <img src={slide3}></img>
            </div>
          </SwiperSlide>
        </Swiper>
      </header>
      <section className="content">
        <div className="text">
          <img src={store3} className="image"></img>
          <div>
            <h1>เกี่ยวกับเรา</h1>
            <span>ร้าน ก.กิจรุ่งเรือง กระจกอลูมิเนียมสิงห์บุรี รับติดตั้ง กั้นห้อง กระจกอลูมิเนียม บานเลื่อน บานสวิง บานกระทุ้ง มุ้งลวด</span>
            <span>ตู้กระจกอลูมิเนียม พร้อมให้บริการรอบจังหวัดสิงห์บุรี โดยช่างผู้เชี่ยวชาญ "ประสบการณ์มากกว่า 30ปี"</span>
          </div>
        </div>
      </section>
    </div>
  );
}
