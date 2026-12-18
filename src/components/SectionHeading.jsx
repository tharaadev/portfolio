// export default function SectionHeading({ eyebrow, title, description, centered = false, light = false }) {
//   return (
//     <div className={`${centered ? "mx-auto text-center" : ""} mb-12 max-w-3xl`}>
//       <p className={`eyebrow ${light ? "!text-amber-300" : ""}`}><span />{eyebrow}</p>
//       <h2 className={`section-title ${light ? "!text-white" : ""}`}>{title}</h2>
//       {description && <p className={`mt-4 leading-7 ${light ? "text-white/65" : "text-muted"}`}>{description}</p>}
//     </div>
//   );
// }


export default function SectionHeading({
  eyebrow,
  title,
  description,
  centered = false,
  light = false,
}) {
  return (
    <div
      className={`${
        centered ? "mx-auto text-center" : ""
      } mb-12 max-w-3xl`}
    >
      <p
        className={`eyebrow ${
          light ? "!text-cyan-300" : "!text-violet-600"
        }`}
      >
        <span />
        {eyebrow}
      </p>
{/* 
      <h2
        className={`section-title ${
          light ? "!text-white" : "!text-[#17172e]"
        }`}
      >
        {title}
      </h2> */}
      <h2 className="section-title !text-white">
  {title}
</h2>

      {description && (
        <p
          className={`mt-4 leading-7 ${
            light ? "text-white/65" : "text-muted"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
