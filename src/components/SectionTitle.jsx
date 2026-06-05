export default function SectionTitle({ eyebrow, title, description, light = false }) {
  return (
    <div className="section-title">
      <p className={`eyebrow ${light ? "text-white/55" : ""}`}>{eyebrow}</p>
      <h2 className={light ? "text-white" : ""}>{title}</h2>
      {description && <p className={light ? "text-white/65" : ""}>{description}</p>}
    </div>
  );
}
