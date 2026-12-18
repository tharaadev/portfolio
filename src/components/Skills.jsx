// import { FiCode, FiDatabase, FiLayers, FiTool } from "react-icons/fi";
// import SectionHeading from "./SectionHeading";
// import { skillGroups } from "../data/portfolio";

// const icons = [FiCode, FiLayers, FiDatabase, FiTool];

// export default function Skills() {
//   return <section id="skills" className="section-pad bg-soft/70"><div className="container-shell">
//     <SectionHeading eyebrow="Technical architecture matrix" title="Core disciplines & toolchain" description="A practical toolkit for shipping reliable mobile applications, from interface implementation to delivery and observability."/>
//     <div className="grid gap-4 md:grid-cols-2">{skillGroups.map((group,i)=>{const Icon=icons[i];return <article key={group.title} className="surface-card p-7"><div className="flex items-center gap-3"><span className="grid h-11 w-11 place-items-center rounded-xl bg-amber-50 text-xl text-amber-800"><Icon/></span><h3 className="font-display text-lg font-semibold">{group.title}</h3></div><p className="mt-4 text-sm leading-6 text-muted">{group.description}</p><div className="mt-6 flex flex-wrap gap-2">{group.items.map(item=><span key={item} className="tag">{item}</span>)}</div></article>})}</div>
//   </div></section>;
// }

import {
  FiCode,
  FiDatabase,
  FiLayers,
  FiTool,
  FiArrowUpRight,
} from "react-icons/fi";

import SectionHeading from "./SectionHeading";
import { skillGroups } from "../data/portfolio";

const icons = [FiCode, FiLayers, FiDatabase, FiTool];

export default function Skills() {
  return (
    <section id="skills" className="skills-section section-pad">
      <div className="container-shell">

        <SectionHeading
          eyebrow="Technical Expertise"
          title="Tools I use to build better apps."
          description="A focused toolkit for developing scalable Flutter applications, writing maintainable code, and building reliable mobile experiences."
        />

        <div className="skills-grid">
          {skillGroups.map((group, i) => {
            const Icon = icons[i % icons.length];

            return (
              <article className="skill-card" key={group.title}>
                <div className="skill-card-top">
                  <div className="skill-icon">
                    <Icon />
                  </div>

                  <span className="skill-index">
                    0{i + 1}
                  </span>
                </div>

                <h3 className="skill-title">
                  {group.title}
                </h3>

                <p className="skill-description">
                  {group.description}
                </p>

                <div className="skill-tags">
                  {group.items.map((item) => (
                    <span className="skill-tag" key={item}>
                      {item}
                    </span>
                  ))}
                </div>

                <div className="skill-card-footer">
                  <span>TECH STACK</span>
                  <FiArrowUpRight />
                </div>
              </article>
            );
          })}
        </div>

      </div>
    </section>
  );
}
