export default function SectionHeading({ eyebrow, title, text, center = false, id }) {
  return (
    <div className={`section-head ${center ? "section-head--center" : ""}`}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2 id={id}>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}
