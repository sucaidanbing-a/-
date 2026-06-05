import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  function submit(event) {
    event.preventDefault();
    setSent(true);
    event.currentTarget.reset();
  }

  return (
    <form className="contact-form" onSubmit={submit}>
      <div className="form-grid">
        <label><span>姓名 *</span><input required name="name" placeholder="您的姓名" /></label>
        <label><span>電話 *</span><input required name="phone" type="tel" placeholder="09xx xxx xxx" /></label>
        <label><span>入住日期 *</span><input required name="date" type="date" /></label>
        <label><span>入住人數 *</span>
          <select required name="guests" defaultValue="">
            <option value="" disabled>請選擇人數</option>
            {[1,2,3,4,5,6,7,8,9,10,11,12].map(n => <option key={n} value={n}>{n} 人</option>)}
          </select>
        </label>
      </div>
      <label><span>備註</span><textarea name="note" rows="4" placeholder="想詢問的房型、住宿需求，或任何想告訴我們的事。" /></label>
      <button className="button button-dark w-full justify-center sm:w-auto" type="submit">
        送出住宿詢問 <ArrowRight size={16} />
      </button>
      {sent && <p className="success-message"><Check size={16} /> 已收到您的詢問，我們會盡快與您聯繫。</p>}
    </form>
  );
}
