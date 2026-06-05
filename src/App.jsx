import { useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  Camera,
  Check,
  ChevronRight,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import BookingEngine from "./components/BookingEngine";
import ContactForm from "./components/ContactForm";
import ImagePlaceholder from "./components/ImagePlaceholder";
import Navbar from "./components/Navbar";
import RoomCard from "./components/RoomCard";
import SectionTitle from "./components/SectionTitle";
import { bookingFacts, places, rooms } from "./data";

const googleMapsUrl = "https://maps.app.goo.gl/Zj9D1YZcdD6vt95v7";
const instagramUrl = "https://www.instagram.com/ruiqi.inn?igsh=a2ZrbWNudWN0c2Ji&utm_source=qr";
const googleFeaturedPhoto = "https://lh3.googleusercontent.com/gps-cs-s/APNQkAGELX9w1Aezxbnv8qVGIXNCZTS9hoLdp-ZeHzb7L7b4DE3gB9qXEkdhgQiq_3BtRXSp5_Kt4tz__w5x7JWOEOWh7TKYmZzl6Vq7FYHSrjrRZoKT9AFhd7APFEjIJTulRr0Sv9H-=s2048-v1";

function App() {
  const [selectedRoomId, setSelectedRoomId] = useState(rooms[0].id);

  return (
    <div id="top" className="overflow-hidden">
      <Navbar />

      <main>
        <section className="hero-section">
          <div className="hero-art">
            <div className="hero-sun" />
            <div className="hero-haze haze-one" />
            <div className="hero-haze haze-two" />
            <div className="hero-house">
              <div className="house-window" /><div className="house-door" /><div className="house-window" />
            </div>
            <div className="hero-sea" />
          </div>
          <div className="hero-content">
            <p className="eyebrow">PINGTUNG · DONGGANG</p>
            <h1>在東港，住進一段<br /><em>剛剛好的慢生活</em></h1>
            <p className="hero-subtitle">瑞柒民宿，給旅人一個乾淨、安靜、溫暖的落腳處。</p>
            <div className="flex flex-wrap gap-3">
              <a className="button button-dark" href="#booking">立即訂房 <ArrowRight size={16} /></a>
              <a className="button button-light" href="#rooms">查看房型</a>
            </div>
          </div>
          <a className="hero-address" href={googleMapsUrl} target="_blank" rel="noreferrer">
            <MapPin size={15} />
            <span>屏東縣東港鎮明禮路 176 巷 26 號</span>
          </a>
          <a href="#about" className="scroll-down" aria-label="向下閱讀"><ArrowDown size={17} /></a>
        </section>

        <section className="section-wrap about-section" id="about">
          <div className="about-images">
            <ImagePlaceholder
              label="Google 商家精選"
              src={googleFeaturedPhoto}
              alt="瑞柒民宿外觀招牌"
              className="about-main-image"
            />
            <ImagePlaceholder label="東港日常細節" tone="sun" className="about-small-image" />
            <span className="handwritten-note">home, away from home.</span>
          </div>
          <div className="about-copy">
            <SectionTitle eyebrow="ABOUT RUIQI" title={<>把旅途照顧好，<br />像家一樣自然。</>} />
            <div className="story-copy">
              <p>瑞柒是一間由家人一起經營的東港民宿。我們喜歡這座小鎮早晨的陽光、港邊的風，也喜歡旅人回到房裡後，終於能放鬆下來的樣子。</p>
              <p>沒有刻意堆疊的華麗，只有每天認真整理的房間、舒服乾淨的床，以及我們熟悉的東港生活。希望無論你是帶家人旅行、和朋友尋味，或準備搭船前往小琉球，都能在這裡好好睡一晚。</p>
            </div>
            <div className="values-grid">
              {[["01","家庭經營"],["02","乾淨舒適"],["03","在地生活"]].map(([n, label]) => (
                <div key={n}><span>{n}</span><strong>{label}</strong></div>
              ))}
            </div>
          </div>
        </section>

        <section className="rooms-section" id="rooms">
          <div className="section-wrap">
            <SectionTitle eyebrow="OUR ROOMS" title="壹福、貳寶、參圓。" description="全館共三間四人房，定價每晚 NT$4,000。一般平日享 8 折，特定國定假日依日期加價 15%～20%。" />
            <div className="room-grid">
              {rooms.map((room, index) => (
                <RoomCard
                  room={room}
                  index={index}
                  key={room.name}
                  onSelect={setSelectedRoomId}
                />
              ))}
            </div>
          </div>
        </section>

        <section className="places-section" id="places">
          <div className="section-wrap">
            <div className="places-heading">
              <SectionTitle eyebrow="NEARBY DONGGANG" title={<>從瑞柒出發，<br />遇見東港的日常。</>} description="市場的鮮味、海灣的風、廟埕的故事，以及出發去小琉球前的期待，都離瑞柒不遠。" light />
              <div className="place-compass"><span>東港</span><small>DONGGANG</small></div>
            </div>
            <div className="places-grid">
              {places.map(({ name, tag, icon: Icon, time, description }, index) => (
                <article className="place-card" key={name}>
                  <div className="place-card-top">
                    <span>0{index + 1}</span><Icon size={23} strokeWidth={1.3} />
                  </div>
                  <p>{tag}</p><h3>{name}</h3>
                  <div className="place-detail"><span>{time}</span><ChevronRight size={15} /></div>
                  <small>{description}</small>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="booking-section" id="booking">
          <div className="section-wrap">
            <div className="booking-heading">
              <SectionTitle eyebrow="BOOK YOUR STAY" title="選好日期，訂一晚東港日常。" description="定價每房每晚 NT$4,000；一般平日享 20% 折扣，特定國定假日加價 15%～20%。系統會依日期自動計算。" />
              <p className="booking-availability"><span />三間房開放預訂查詢</p>
            </div>
            <BookingEngine
              rooms={rooms}
              selectedRoomId={selectedRoomId}
              onRoomChange={setSelectedRoomId}
            />
            <div className="booking-info-grid">
              <div className="booking-notes">
                <h3>訂房注意事項</h3>
                {[
                  "訂房成立後，將提供保留房間與付款方式。",
                  "室內全面禁菸，並請降低音量，一起維護安靜住宿品質。",
                  "如有孩童、長輩同行或特殊需求，歡迎訂房時事先告知。",
                  "取消與延期規定將於訂房確認時完整說明。",
                ].map(note => <p key={note}><Check size={16} />{note}</p>)}
              </div>
              <div className="direct-contact">
                <span>DIRECT BOOKING</span>
                <h3>直接與我們聯絡，<br />確認最適合的房間。</h3>
                <div><Phone size={17} /> 聯絡電話：0972 830 898</div>
                <div><MessageCircle size={17} /> <a href={instagramUrl} target="_blank" rel="noreferrer">Instagram：@ruiqi.inn</a></div>
              </div>
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="section-wrap contact-grid">
            <div>
              <SectionTitle eyebrow="CONTACT US" title={<>把你的旅行日期，<br />先告訴我們。</>} description="填寫以下資訊後，我們會再與你確認房況與訂房細節。" />
              <div className="contact-meta">
                <div><MapPin size={20} /><p><span>民宿地址</span><a href={googleMapsUrl} target="_blank" rel="noreferrer">屏東縣東港鎮明禮路176巷26號</a></p></div>
                <div><Phone size={20} /><p><span>聯絡電話</span><a href="tel:0972830898">0972 830 898</a></p></div>
                <div><Mail size={20} /><p><span>電子信箱</span>hello@ruiqi-stay.example</p></div>
              </div>
            </div>
            <ContactForm />
          </div>
        </section>

        <section className="map-section">
          <div className="map-placeholder">
            <iframe
              title="瑞柒民宿 Google 地圖"
              src="https://www.google.com/maps?q=22.4728195,120.4633171&z=17&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
            <div className="map-card">
              <MapPin size={24} />
              <div><strong>瑞柒民宿</strong><span>屏東縣東港鎮明禮路176巷26號</span></div>
              <a href={googleMapsUrl} target="_blank" rel="noreferrer">開啟導航 <ArrowRight size={15} /></a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="section-wrap">
          <div className="footer-main">
            <div className="footer-brand">
              <span className="brand-symbol">柒</span>
              <div><strong>瑞柒民宿</strong><small>RUIQI HOMESTAY · DONGGANG</small></div>
            </div>
            <p>一間安靜、乾淨，也有東港生活溫度的民宿。</p>
            <div className="footer-social"><a href={instagramUrl} target="_blank" rel="noreferrer" aria-label="Instagram"><Camera /></a><a href="tel:0972830898" aria-label="撥打電話"><Phone /></a></div>
          </div>
          <div className="footer-bottom">
            <span>© 2026 瑞柒民宿 RUIQI HOMESTAY</span>
            <span>屏東縣東港鎮明禮路176巷26號</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
