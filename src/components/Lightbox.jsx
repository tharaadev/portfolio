// import { useEffect } from "react";
// import { FiChevronLeft, FiChevronRight, FiX } from "react-icons/fi";

// export default function Lightbox({ item, onClose, onMove }) {
//   useEffect(() => {
//     if (!item) return;
//     const handleKey = (e) => {
//       if (e.key === "Escape") onClose();
//       if (e.key === "ArrowRight") onMove(1);
//       if (e.key === "ArrowLeft") onMove(-1);
//     };
//     document.addEventListener("keydown", handleKey);
//     document.body.style.overflow = "hidden";
//     return () => { document.removeEventListener("keydown", handleKey); document.body.style.overflow = ""; };
//   }, [item, onClose, onMove]);

//   if (!item) return null;
//   const { project, index } = item;
//   const image = project.images[index];
//   return <div role="dialog" aria-modal="true" aria-label={`${project.name} image gallery`} onMouseDown={e=>{if(e.target===e.currentTarget) onClose();}} className="fixed inset-0 z-[70] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm">
//     <button onClick={onClose} aria-label="Close gallery" className="absolute right-5 top-5 rounded-full bg-white/10 p-3 text-white hover:bg-white/20"><FiX size={22}/></button>
//     <button onClick={()=>onMove(-1)} aria-label="Previous image" className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-3 text-white hover:bg-white/20 sm:left-8"><FiChevronLeft size={26}/></button>
//     <figure className="flex max-h-[90vh] max-w-5xl flex-col items-center">
//       <img src={image.src} alt={image.alt} className="max-h-[78vh] max-w-full rounded-xl object-contain shadow-2xl"/>
//       <figcaption className="mt-4 text-center text-sm text-white/80">{project.name} <span className="mx-2 text-white/40">·</span> {index+1} / {project.images.length}</figcaption>
//     </figure>
//     <button onClick={()=>onMove(1)} aria-label="Next image" className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-3 text-white hover:bg-white/20 sm:right-8"><FiChevronRight size={26}/></button>
//   </div>;
// }



import { useEffect } from "react";
import {
  FiChevronLeft,
  FiChevronRight,
  FiX,
} from "react-icons/fi";

export default function Lightbox({ item, onClose, onMove }) {
  useEffect(() => {
    if (!item) return;

    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onMove(1);
      if (e.key === "ArrowLeft") onMove(-1);
    };

    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [item, onClose, onMove]);

  if (!item) return null;

  const { project, index } = item;
  const image = project.images[index];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${project.name} image gallery`}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-[70] flex items-center justify-center bg-[#080916]/95 p-4 backdrop-blur-xl"
    >
      <button
        onClick={onClose}
        aria-label="Close gallery"
        className="absolute right-5 top-5 rounded-full border border-white/10 bg-white/10 p-3 text-white transition hover:border-violet-400/50 hover:bg-violet-500/20"
      >
        <FiX size={22} />
      </button>

      <button
        onClick={() => onMove(-1)}
        aria-label="Previous image"
        className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full border border-white/10 bg-white/10 p-3 text-white transition hover:bg-violet-500/30 sm:left-8"
      >
        <FiChevronLeft size={26} />
      </button>

      <figure className="flex max-h-[90vh] max-w-5xl flex-col items-center">
        <img
          src={image.src}
          alt={image.alt}
          className="max-h-[78vh] max-w-full rounded-2xl border border-white/10 object-contain shadow-2xl shadow-violet-950/30"
        />

        <figcaption className="mt-5 text-center text-sm text-white/75">
          {project.name}
          <span className="mx-3 text-violet-400">·</span>
          <span className="text-cyan-300">
            {index + 1} / {project.images.length}
          </span>
        </figcaption>
      </figure>

      <button
        onClick={() => onMove(1)}
        aria-label="Next image"
        className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full border border-white/10 bg-white/10 p-3 text-white transition hover:bg-violet-500/30 sm:right-8"
      >
        <FiChevronRight size={26} />
      </button>
    </div>
  );
}
