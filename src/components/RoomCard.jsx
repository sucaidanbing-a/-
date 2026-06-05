import { ArrowUpRight, Users } from "lucide-react";
import ImagePlaceholder from "./ImagePlaceholder";

export default function RoomCard({ room, index, onSelect }) {
  return (
    <article className="room-card reveal" style={{ "--delay": `${index * 100}ms` }}>
      <div className="relative overflow-hidden">
        <ImagePlaceholder label={`${room.name}實景`} tone={room.tone} className="aspect-[4/3]" />
        <span className="room-number">{room.number}</span>
      </div>
      <div className="p-6 sm:p-7">
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <h3>{room.name}</h3>
            <div className="mt-2 flex items-center gap-2 text-sm text-ink/55">
              <Users size={15} /> 最多入住 4 人
            </div>
          </div>
          <p className="room-price"><span>NT$</span> 4,000<small>定價 / 晚</small></p>
        </div>
        <p className="mb-6 text-sm leading-7 text-ink/60">{room.description}</p>
        <div className="mb-7 grid gap-3 border-y border-ink/10 py-5">
          {room.features.map(({ icon: Icon, label }) => (
            <div className="flex items-center gap-3 text-sm" key={label}>
              <Icon size={16} strokeWidth={1.5} className="text-sea" />
              <span>{label}</span>
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between">
          <span className="text-xs tracking-wide text-ink/45">一般平日 8 折 NT$3,200</span>
          <a
            className="round-link"
            href="#booking"
            aria-label={`預訂${room.name}`}
            onClick={() => onSelect?.(room.id)}
          ><ArrowUpRight size={17} /></a>
        </div>
      </div>
    </article>
  );
}
