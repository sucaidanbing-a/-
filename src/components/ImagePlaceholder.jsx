import { ImageIcon } from "lucide-react";

export default function ImagePlaceholder({ label, tone = "mist", className = "", src, alt = "" }) {
  if (src) {
    return (
      <figure className={`image-placeholder image-photo ${className}`}>
        <img src={src} alt={alt || label} />
        <figcaption>{label}</figcaption>
      </figure>
    );
  }

  return (
    <div className={`image-placeholder placeholder-${tone} ${className}`} aria-label={`${label}圖片預留位置`}>
      <div className="placeholder-orb" />
      <div className="placeholder-lines" />
      <div className="relative z-10 flex flex-col items-center gap-3 text-center">
        <ImageIcon size={24} strokeWidth={1.2} />
        <span>{label}</span>
        <small>IMAGE PLACEHOLDER</small>
      </div>
    </div>
  );
}
