import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  BedDouble,
  CalendarDays,
  CheckCircle2,
  CreditCard,
  Moon,
  ShieldCheck,
  Users,
} from "lucide-react";
import { getNightPrice } from "../pricing";

const formatMoney = (value) => `NT$ ${value.toLocaleString("zh-TW")}`;

function toInputDate(date) {
  const local = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 10);
}

function createInitialDates() {
  const checkin = new Date();
  checkin.setDate(checkin.getDate() + 1);
  const checkout = new Date(checkin);
  checkout.setDate(checkout.getDate() + 1);
  return { checkin: toInputDate(checkin), checkout: toInputDate(checkout) };
}

function calculateStay(checkin, checkout, room) {
  if (!checkin || !checkout || !room) return { nights: 0, total: 0, priceTypes: [] };
  const start = new Date(`${checkin}T12:00:00`);
  const end = new Date(`${checkout}T12:00:00`);
  if (end <= start) return { nights: 0, total: 0, priceTypes: [] };

  let total = 0;
  let nights = 0;
  const priceTypes = new Map();
  const cursor = new Date(start);
  while (cursor < end) {
    const nightRate = getNightPrice(cursor);
    total += nightRate.price;
    const current = priceTypes.get(nightRate.label) || { ...nightRate, nights: 0 };
    current.nights += 1;
    priceTypes.set(nightRate.label, current);
    nights += 1;
    cursor.setDate(cursor.getDate() + 1);
  }
  return { nights, total, priceTypes: [...priceTypes.values()] };
}

export default function BookingEngine({ rooms, selectedRoomId, onRoomChange }) {
  const initialDates = useMemo(createInitialDates, []);
  const [form, setForm] = useState({
    roomId: selectedRoomId || rooms[0].id,
    checkin: initialDates.checkin,
    checkout: initialDates.checkout,
    guests: "4",
    name: "",
    phone: "",
    email: "",
    note: "",
  });
  const [complete, setComplete] = useState(null);
  const today = toInputDate(new Date());

  useEffect(() => {
    if (selectedRoomId) setForm((current) => ({ ...current, roomId: selectedRoomId }));
  }, [selectedRoomId]);

  const selectedRoom = rooms.find((room) => room.id === form.roomId) || rooms[0];
  const stay = useMemo(
    () => calculateStay(form.checkin, form.checkout, selectedRoom),
    [form.checkin, form.checkout, selectedRoom],
  );
  const deposit = Math.ceil(stay.total * 0.3 / 100) * 100;

  function update(field, value) {
    setComplete(null);
    setForm((current) => {
      const next = { ...current, [field]: value };
      if (field === "checkin" && next.checkout <= value) {
        const date = new Date(`${value}T12:00:00`);
        date.setDate(date.getDate() + 1);
        next.checkout = toInputDate(date);
      }
      return next;
    });
    if (field === "roomId") onRoomChange?.(value);
  }

  function submit(event) {
    event.preventDefault();
    if (!stay.nights) return;
    const reference = `RQ${new Date().getFullYear()}${String(Date.now()).slice(-6)}`;
    setComplete({ reference, room: selectedRoom.name, total: stay.total });
  }

  if (complete) {
    return (
      <div className="booking-complete">
        <span className="complete-icon"><CheckCircle2 size={34} /></span>
        <p className="eyebrow">RESERVATION RECEIVED</p>
        <h3>已收到您的訂房需求</h3>
        <p>訂單編號 <strong>{complete.reference}</strong></p>
        <div className="complete-summary">
          <span>{complete.room}</span>
          <span>{form.checkin} → {form.checkout}</span>
          <strong>{formatMoney(complete.total)}</strong>
        </div>
        <p className="complete-note">這是網站預訂展示流程，尚未串接金流。民宿確認房況後，將透過電話或 Email 與您聯絡。</p>
        <button className="button button-dark" type="button" onClick={() => setComplete(null)}>建立另一筆預訂</button>
      </div>
    );
  }

  return (
    <form className="booking-engine" onSubmit={submit}>
      <div className="booking-fields">
        <label>
          <span><BedDouble size={15} />選擇房型</span>
          <select name="room" data-testid="booking-room" value={form.roomId} onChange={(event) => update("roomId", event.target.value)}>
            {rooms.map((room) => <option value={room.id} key={room.id}>{room.name}</option>)}
          </select>
        </label>
        <label>
          <span><CalendarDays size={15} />入住日期</span>
          <input name="checkin" data-testid="booking-checkin" type="date" min={today} value={form.checkin} onChange={(event) => update("checkin", event.target.value)} required />
        </label>
        <label>
          <span><CalendarDays size={15} />退房日期</span>
          <input name="checkout" data-testid="booking-checkout" type="date" min={form.checkin} value={form.checkout} onChange={(event) => update("checkout", event.target.value)} required />
        </label>
        <label>
          <span><Users size={15} />入住人數</span>
          <select name="guests" data-testid="booking-guests" value={form.guests} onChange={(event) => update("guests", event.target.value)}>
            {[1, 2, 3, 4].map((guest) => <option value={guest} key={guest}>{guest} 位旅人</option>)}
          </select>
        </label>
      </div>

      <div className="booking-body">
        <div className="guest-details">
          <div className="form-heading">
            <span>01</span><div><h3>旅客資料</h3><p>請留下主要聯絡人的資料。</p></div>
          </div>
          <div className="guest-grid">
            <label><span>姓名 *</span><input name="name" data-testid="booking-name" value={form.name} onChange={(event) => update("name", event.target.value)} placeholder="您的姓名" required /></label>
            <label><span>聯絡電話 *</span><input name="phone" data-testid="booking-phone" type="tel" value={form.phone} onChange={(event) => update("phone", event.target.value)} placeholder="09xx xxx xxx" required /></label>
            <label className="wide"><span>電子信箱 *</span><input name="email" data-testid="booking-email" type="email" value={form.email} onChange={(event) => update("email", event.target.value)} placeholder="hello@example.com" required /></label>
            <label className="wide"><span>住宿備註</span><textarea rows="3" value={form.note} onChange={(event) => update("note", event.target.value)} placeholder="孩童、長輩同行或其他住宿需求" /></label>
          </div>
        </div>

        <aside className="booking-summary">
          <p className="eyebrow">YOUR STAY</p>
          <h3>{selectedRoom.name}</h3>
          <div className="summary-dates">
            <div><span>入住</span><strong>{form.checkin}</strong><small>15:00 後</small></div>
            <ArrowRight size={18} />
            <div><span>退房</span><strong>{form.checkout}</strong><small>11:00 前</small></div>
          </div>
          <div className="summary-lines">
            <p><span><Moon size={15} />住宿晚數</span><strong>{stay.nights} 晚</strong></p>
            <p><span><Users size={15} />入住人數</span><strong>{form.guests} 人</strong></p>
            {stay.priceTypes.map((rate) => (
              <p key={rate.label}>
                <span>{rate.label} {rate.adjustment > 0 ? `+${rate.adjustment}%` : rate.adjustment < 0 ? `${rate.adjustment}%` : ""}</span>
                <strong>{rate.nights} 晚</strong>
              </p>
            ))}
          </div>
          <div className="summary-total"><span>住宿總額</span><strong>{formatMoney(stay.total)}</strong></div>
          <div className="deposit-row"><CreditCard size={16} /><span>預計訂金 30%</span><strong>{formatMoney(deposit)}</strong></div>
          <button className="button button-dark booking-submit" type="submit" disabled={!stay.nights}>
            送出訂房需求 <ArrowRight size={16} />
          </button>
          <p className="secure-note"><ShieldCheck size={14} />送出後不會立即扣款</p>
        </aside>
      </div>
    </form>
  );
}
