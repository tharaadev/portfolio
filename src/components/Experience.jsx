// import { FiArrowUpRight } from "react-icons/fi";
// import SectionHeading from "./SectionHeading";
// import { experience } from "../data/portfolio";

// export default function Experience() {
//   return <section id="experience" className="section-pad"><div className="container-shell">
//     <SectionHeading eyebrow="Career milestones" title="Leadership & engineering track" description="A path shaped by product delivery, technical ownership and continuous learning."/>
//     <div className="relative ml-2 border-l border-line pl-8 md:ml-8 md:pl-12">{experience.map((item,i)=><article key={item.role} className="relative pb-10 last:pb-0"><span className="absolute -left-[38px] top-1 h-3 w-3 rounded-full border-[3px] border-amber-700 bg-white md:-left-[54px]"/><p className="font-mono text-[10px] uppercase tracking-widest text-amber-800">{item.period}</p><div className="mt-2 flex flex-wrap items-center gap-3"><h3 className="font-display text-xl font-semibold">{item.role}</h3><span className="text-muted">· {item.company}</span></div><p className="mt-3 max-w-2xl text-sm leading-7 text-muted">{item.description}</p></article>)}</div>
//   </div></section>;
// }


import {
  FiBriefcase,
  FiCalendar,
  FiArrowUpRight,
  FiCheckCircle,
} from "react-icons/fi";

import SectionHeading from "./SectionHeading";
import { experience } from "../data/portfolio";

export default function Experience() {
  return (
    <section id="experience" className="experience-section section-pad">
      <div className="container-shell">

        <SectionHeading
          eyebrow="Professional Journey"
          title="Experience that builds real products."
          description="My professional journey in developing mobile applications, solving engineering challenges, and delivering maintainable Flutter solutions."
        />

        <div className="experience-list">
          {experience.map((item, i) => (
            <article className="experience-card" key={`${item.company}-${i}`}>

              <div className="experience-top">

                <div className="experience-company-icon">
                  <FiBriefcase />
                </div>

                <div className="experience-period">
                  <FiCalendar />
                  {item.period}
                </div>

              </div>

              <div className="experience-main">

                <div className="experience-heading">
                  <div>
                    <p className="experience-company">
                      {item.company}
                    </p>

                    <h3 className="experience-role">
                      {item.role}
                    </h3>
                  </div>

                  <span className="experience-status">
                    Professional Experience
                  </span>
                </div>

                <p className="experience-description">
                  {item.description}
                </p>

                {item.highlights?.length > 0 && (
                  <div className="experience-highlights">
                    <p className="experience-label">
                      KEY CONTRIBUTIONS
                    </p>

                    {item.highlights.map((highlight, index) => (
                      <div
                        className="experience-highlight"
                        key={index}
                      >
                        <FiCheckCircle />
                        <span>{highlight}</span>
                      </div>
                    ))}
                  </div>
                )}

                {item.technologies?.length > 0 && (
                  <div className="experience-tech">
                    {item.technologies.map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>
                )}

              </div>

              <div className="experience-card-decoration">
                <FiArrowUpRight />
              </div>

            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
