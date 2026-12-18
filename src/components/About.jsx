// import { FiLayers, FiShield } from "react-icons/fi";
// import SectionHeading from "./SectionHeading";

// const pillars = [
//   { icon: FiLayers, title: "Human-centric UX", text: "Thoughtful interactions, clear navigation and accessible interfaces that feel natural to use.", meta: "Interaction design" },
//   { icon: FiLayers, title: "Robust architecture", text: "Maintainable codebases, clear boundaries and scalable application structures.", meta: "Clean architecture" },
//   { icon: FiShield, title: "Performance & reliability", text: "Fast startup, efficient data flows, secure storage and dependable offline behavior.", meta: "Production quality" },
// ];

// export default function About() {
//   return <section id="about" className="section-pad bg-soft/70">
//     <div className="container-shell">
//       <SectionHeading eyebrow="Architectural ethos" title="Great mobile products balance engineering rigor with human experience." description="I approach every project with a focus on usability, performance and long-term maintainability. The best technology is the one that makes the experience feel effortless." />
//       <div className="grid gap-4 md:grid-cols-3">
//         {pillars.map(({ icon: Icon, ...p }, i) => <article key={p.title} className="surface-card p-7"><div className="mb-7 grid h-12 w-12 place-items-center rounded-xl bg-amber-50 text-2xl text-amber-800"><Icon /></div><p className="eyebrow">Pillar 0{i + 1}</p><h3 className="mt-3 font-display text-xl font-semibold">{p.title}</h3><p className="mt-3 text-sm leading-7 text-muted">{p.text}</p><div className="mt-7 border-t border-line pt-4 text-xs font-medium text-muted">{p.meta}</div></article>)}
//       </div>
//     </div>
//   </section>;
// }



import {
  FiLayers,
  FiShield,
  FiSmartphone,
  FiArrowUpRight,
} from "react-icons/fi";
import SectionHeading from "./SectionHeading";

const pillars = [
  {
    icon: FiSmartphone,
    number: "01",
    title: "User-Focused Interfaces",
    text:
      "Building responsive and intuitive mobile interfaces with Flutter, creating smooth experiences across different screen sizes.",
    meta: "Flutter UI Development",
  },
  {
    icon: FiLayers,
    number: "02",
    title: "Clean & Maintainable Code",
    text:
      "Structuring applications with Clean Architecture, reusable components, and efficient state management using BLoC and Cubit.",
    meta: "Architecture & State Management",
  },
  {
    icon: FiShield,
    number: "03",
    title: "Reliable App Integration",
    text:
      "Connecting mobile applications with REST APIs and Firebase while focusing on efficient data handling and application reliability.",
    meta: "APIs & Data Integration",
  },
];

export default function About() {
  return (
    <section id="about" className="about-section section-pad">
      <div className="container-shell">

        <div className="about-intro">
          <SectionHeading
            eyebrow="ABOUT ME"
            title="Building mobile experiences with purpose and precision."
            description="I'm a Flutter Developer passionate about building scalable, maintainable, and user-friendly mobile applications. I focus on clean architecture, thoughtful UI development, and turning ideas into reliable digital products."
          />

          <div className="about-side-label">
            <span className="about-side-icon">
              <FiArrowUpRight />
            </span>
            <span>
              <strong>My approach</strong>
              <small>Design · Engineering · Quality</small>
            </span>
          </div>
        </div>

        <div className="about-pillars">
          {pillars.map(({ icon: Icon, ...pillar }) => (
            <article className="about-card" key={pillar.number}>

              <div className="about-card-top">
                <div className="about-icon">
                  <Icon />
                </div>

                <span className="about-number">
                  / {pillar.number}
                </span>
              </div>

              <h3>{pillar.title}</h3>

              <p>{pillar.text}</p>

              <div className="about-card-footer">
                <span className="about-card-dot" />
                {pillar.meta}
              </div>

            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
