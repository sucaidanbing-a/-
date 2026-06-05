import { useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  ["關於瑞柒", "#about"],
  ["房型介紹", "#rooms"],
  ["周邊散策", "#places"],
  ["訂房資訊", "#booking"],
  ["聯絡我們", "#contact"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="navbar">
      <a href="#top" className="brand" aria-label="瑞柒民宿首頁">
        <span className="brand-symbol">柒</span>
        <span><strong>瑞柒民宿</strong><small>RUIQI HOMESTAY</small></span>
      </a>
      <nav className="hidden items-center gap-8 lg:flex">
        {links.map(([label, href]) => <a className="nav-link" href={href} key={href}>{label}</a>)}
      </nav>
      <a className="button button-dark hidden lg:inline-flex" href="#booking">立即訂房</a>
      <button className="menu-button lg:hidden" onClick={() => setOpen(!open)} aria-label="開啟導覽選單">
        {open ? <X /> : <Menu />}
      </button>
      <div className={`mobile-menu ${open ? "open" : ""}`}>
        {links.map(([label, href]) => <a href={href} key={href} onClick={() => setOpen(false)}>{label}</a>)}
        <a className="button button-dark" href="#booking" onClick={() => setOpen(false)}>立即訂房</a>
      </div>
    </header>
  );
}
