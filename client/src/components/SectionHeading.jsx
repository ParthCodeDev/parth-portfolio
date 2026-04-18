export function SectionHeading({ eyebrow, title, body, align = "left" }) {
  const alignmentClass = align === "center" ? "items-center text-center" : "items-start text-left";

  return (
    <div className={`flex max-w-3xl flex-col gap-3 ${alignmentClass}`}>
      <span className="text-xs font-semibold uppercase tracking-[0.35em] text-[#d6b980]">
        {eyebrow}
      </span>
      <h2 className="text-4xl leading-tight text-[#f5f1e8] sm:text-5xl">{title}</h2>
      {body ? <p className="text-base leading-7 text-[#c2c6cf] sm:text-lg">{body}</p> : null}
    </div>
  );
}
