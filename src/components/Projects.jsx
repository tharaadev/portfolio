// import { useCallback, useState } from "react";
// import { FiArrowUpRight, FiGithub } from "react-icons/fi";
// import { SiGoogleplay, SiAppstore } from "react-icons/si";
// import { projects } from "../data/portfolio";
// import SectionHeading from "./SectionHeading";
// import ProjectGallery from "./ProjectGallery";
// import Lightbox from "./Lightbox";

// function ProjectCard({ project, onOpen }) {
//   return <article className="surface-card grid items-center gap-8 p-5 md:p-8 lg:grid-cols-2 lg:gap-10">
//     <div className="min-w-0">
//       <div className="mb-5 flex flex-wrap items-center justify-between gap-3"><span className="eyebrow">Project {project.number}</span><span className="rounded-full bg-soft px-3 py-1.5 text-[10px] font-medium text-muted">{project.category}</span></div>
//       <h3 className="font-display text-3xl font-semibold tracking-tight">{project.name}</h3>
//       <p className="mt-4 max-w-xl text-sm leading-7 text-muted">{project.description}</p>
//       <div className="mt-6 flex flex-wrap gap-2">{project.technologies.map(t=><span className="tag" key={t}>{t}</span>)}</div>
//       <div className="mt-8 flex flex-wrap gap-2">
//         <a href={project.links?.appStore || "#"} className="link-chip"><SiAppstore/> App Store</a>
//         <a href={project.links?.googlePlay || "#"} className="link-chip"><SiGoogleplay/> Google Play</a>
//         <a href={project.links?.github || "#"} className="link-chip"><FiGithub/> GitHub</a>
//         <a href={project.links?.demo || "#"} className="link-chip">Case study <FiArrowUpRight/></a>
//       </div>
//     </div>
//     <ProjectGallery project={project} onOpen={onOpen}/>
//   </article>;
// }

// export default function Projects() {
//   const [lightbox, setLightbox] = useState(null);
//   const open = useCallback((item) => setLightbox(item), []);
//   const close = useCallback(() => setLightbox(null), []);
//   const move = useCallback((step) => setLightbox(current => {
//     if (!current) return current;
//     const count = current.project.images.length;
//     return { ...current, index: (current.index + step + count) % count };
//   }), []);

//   return <section id="projects" className="section-pad">
//     <div className="container-shell">
//       <SectionHeading eyebrow="Selected work" title="Applications built to make a difference." description="A selection of mobile products, from early product thinking to polished experiences in the hands of real users."/>
//       <div className="space-y-7">{projects.map(project=><ProjectCard key={project.id} project={project} onOpen={open}/>)}</div>
//     </div>
//     <Lightbox item={lightbox} onClose={close} onMove={move}/>
//   </section>;
// }


import { useCallback, useState } from "react";
import {
  FiArrowUpRight,
  FiGithub,
  FiExternalLink,
} from "react-icons/fi";
import { SiGoogleplay, SiAppstore } from "react-icons/si";

import { projects } from "../data/portfolio";
import SectionHeading from "./SectionHeading";
import ProjectGallery from "./ProjectGallery";
import Lightbox from "./Lightbox";
import Reveal from "./Reveal";
function ProjectCard({ project, onOpen }) {
  const links = [
    {
      key: "appStore",
      label: "App Store",
      icon: <SiAppstore />,
    },
    {
      key: "googlePlay",
      label: "Google Play",
      icon: <SiGoogleplay />,
    },
    {
      key: "github",
      label: "GitHub",
      icon: <FiGithub />,
    },
    {
      key: "demo",
      label: "Live Demo",
      icon: <FiExternalLink />,
    },
  ].filter(({ key }) => {
    const url = project.links?.[key];
    return url && url !== "#";
  });

  return (
    <article className="project-card">

      {/* Project information */}
      <div className="project-info">

        <div className="project-topline">
          <span className="project-number">
            PROJECT / {project.number}
          </span>

          <span className="project-category">
            {project.category}
          </span>
        </div>

        <h3 className="project-title">
          {project.name}
          <span>.</span>
        </h3>

        <p className="project-description">
          {project.description}
        </p>

        <div className="project-tech-heading">
          <span className="project-tech-line" />
          TECHNOLOGIES
        </div>

        <div className="project-technologies">
          {project.technologies.map((tech) => (
            <span className="project-tech-tag" key={tech}>
              {tech}
            </span>
          ))}
        </div>

        {links.length > 0 && (
          <div className="project-links">
            {links.map(({ key, label, icon }) => (
              <a
                key={key}
                href={project.links[key]}
                target="_blank"
                rel="noreferrer"
                className="project-link"
              >
                {icon}
                {label}
                <FiArrowUpRight />
              </a>
            ))}
          </div>
        )}

      </div>

      {/* Project gallery */}
      <div className="project-gallery-frame">
        <div className="project-gallery-label">
          <span className="project-gallery-dot" />
          PROJECT PREVIEW
        </div>

        <ProjectGallery
          project={project}
          onOpen={onOpen}
        />
      </div>

    </article>
  );
}

export default function Projects() {
  const [lightbox, setLightbox] = useState(null);

  const open = useCallback((item) => {
    setLightbox(item);
  }, []);

  const close = useCallback(() => {
    setLightbox(null);
  }, []);

  const move = useCallback((step) => {
    setLightbox((current) => {
      if (!current) return current;

      const count = current.project.images.length;

      return {
        ...current,
        index: (current.index + step + count) % count,
      };
    });
  }, []);

  return (
    <section id="projects" className="projects-section section-pad">

      <div className="container-shell">

        <div className="projects-heading">
          <SectionHeading
            eyebrow="SELECTED WORK"
            title="Turning ideas into mobile experiences."
            description="A collection of Flutter applications showcasing my experience in mobile development, application architecture, API integration, and user-focused solutions."
          />

          <div className="projects-count">
            <span>{String(projects.length).padStart(2, "0")}</span>
            <small>FEATURED PROJECTS</small>
          </div>
        </div>

       <div className="projects-list">
  {projects.map((project, index) => (
    <Reveal key={project.id} delay={index * 0.08}>
      <ProjectCard
        project={project}
        onOpen={open}
      />
    </Reveal>
  ))}
</div>

      </div>

      <Lightbox
        item={lightbox}
        onClose={close}
        onMove={move}
      />

    </section>
  );
}
