// import { FiArrowDown, FiArrowUpRight, FiCheckCircle } from "react-icons/fi";
// import { profile, stats } from "../data/portfolio";

// export default function Hero() {
//   return (
//     <section id="home" className="section-pad pt-32">
//       <div className="container-shell">
//         <div className="grid items-center gap-14 lg:grid-cols-[1.15fr_.85fr]">
//           <div>
//             <div className="mb-7 inline-flex items-center gap-2 rounded-full bg-soft px-4 py-2 text-xs text-muted"><span className="h-2 w-2 rounded-full bg-amber-600"/>{profile.role} · Cross-platform & Native</div>
//             <h1 className="max-w-4xl font-display text-4xl font-semibold leading-[1.13] tracking-[-.045em] sm:text-5xl lg:text-[60px]">Engineering fluid, intuitive mobile experiences.</h1>
//             <p className="mt-7 max-w-2xl text-base leading-8 text-muted">{profile.name} — {profile.intro}</p>
//             <div className="mt-9 flex flex-wrap gap-3">
//               <a href="#projects" className="btn-primary">View featured projects <FiArrowDown /></a>
//               <a href="#contact" className="btn-secondary">Get in touch <FiArrowUpRight /></a>
//             </div>
//             <div className="mt-12">
//               <p className="mb-3 font-mono text-[10px] uppercase tracking-[.18em] text-muted">Core engine toolchain</p>
//               <div className="flex flex-wrap gap-2">{["Flutter","React Native","Swift / SwiftUI","Kotlin","Dart","Firebase","GraphQL","Jetpack Compose"].map(x=><span key={x} className="tag">{x}</span>)}</div>
//             </div>
//           </div>
//           <div className="relative mx-auto w-full max-w-[430px]">
//             <div className="absolute -inset-5 rounded-[40%] bg-amber-100/70 blur-3xl"/>
//             <div className="relative overflow-hidden rounded-3xl bg-soft shadow-xl">
//               <img src={profile.portrait} alt={`${profile.name} portrait`} className="h-[480px] w-full object-cover object-top"/>
//               <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"/>
//               <div className="absolute inset-x-5 bottom-5 flex items-center justify-between rounded-2xl border border-white/50 bg-white/90 p-4 backdrop-blur">
//                 <div><p className="font-display font-semibold">{profile.name}</p><p className="mt-1 text-xs text-muted">Mobile Application Engineer</p></div>
//                 <FiCheckCircle className="text-xl text-amber-700"/>
//               </div>
//             </div>
//             <div className="absolute -bottom-7 -left-7 hidden rounded-2xl border border-line bg-white p-4 shadow-lg sm:block"><p className="font-mono text-[10px] uppercase tracking-widest text-muted">Engineering focus</p><p className="mt-1 text-sm font-semibold">Performance · Craft · Scale</p></div>
//           </div>
//         </div>
//         <div className="mt-24 grid grid-cols-2 gap-3 md:grid-cols-4">{stats.map(s=><div key={s.label} className="rounded-2xl bg-soft p-5"><p className="font-display text-3xl font-semibold tracking-tight">{s.value}</p><p className="mt-2 text-xs text-muted">{s.label}</p></div>)}</div>
//       </div>
//     </section>
//   );
// }


import { motion } from "motion/react";
import { FiArrowDown, FiArrowUpRight, FiCode } from "react-icons/fi";
import { profile, stats } from "../data/portfolio";

const technologies = [
  "Flutter",
  "Dart",
  "BLoC / Cubit",
  "Clean Architecture",
  "REST APIs",
  "Firebase",
];

export default function Hero() {
  return (
    <section
      id="home"
      className="hero-section relative overflow-hidden pt-32 pb-16"
    >
      <div className="hero-glow hero-glow-one" />
      <div className="hero-glow hero-glow-two" />
      <div className="hero-grid" />

      <div className="container-shell relative z-10">
        <div className="grid items-center gap-14 lg:grid-cols-[1.15fr_.85fr]">

          {/* Introduction */}
          <motion.div
            className="hero-content"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <div className="hero-status">
              <span className="status-dot" />
              Flutter Developer
              <span className="status-divider">/</span>
              Tartous, Syria
            </div>

            <p className="hero-greeting">HELLO, I'M</p>

            <h1 className="hero-heading">
              {profile.name.split(" ")[0]}
              <br />
              <span>{profile.name.split(" ").slice(1).join(" ")}</span>
            </h1>

            <h2 className="hero-role">
              Flutter Developer
              <span className="hero-role-dot">.</span>
            </h2>

            <p className="hero-description">
              {profile.intro}
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <a href="#projects" className="hero-btn-primary">
                Explore My Work
                <FiArrowDown />
              </a>

              <a href="#contact" className="hero-btn-secondary">
                Let's Connect
                <FiArrowUpRight />
              </a>
            </div>

            <div className="mt-12">
              <p className="hero-tech-label">
                <FiCode />
                TECHNOLOGIES I WORK WITH
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {technologies.map((tech, index) => (
                  <motion.span
                    key={tech}
                    className="hero-tech-tag"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.4,
                      delay: 0.45 + index * 0.07,
                    }}
                  >
                    {tech}
                  </motion.span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Profile image */}
          <motion.div
            className="hero-visual"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="hero-image-glow" />

            <motion.div
              className="hero-image-frame"
              animate={{ y: [0, -5, 0] }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <img
                src={profile.portrait}
                alt={`${profile.name} - Flutter Developer`}
                className="hero-image"
              />

              <div className="hero-image-overlay" />

              <div className="hero-image-caption">
                <div>
                  <p className="hero-caption-name">{profile.name}</p>
                  <p className="hero-caption-role">
                    Flutter Developer · Mobile Engineer
                  </p>
                </div>

                <div className="hero-caption-icon">
                  <FiCode />
                </div>
              </div>
            </motion.div>

            <div className="hero-floating-card">
              <span className="floating-card-icon">
                <FiCode />
              </span>
              <div>
                <p>2+ Years</p>
                <span>Building Mobile Apps</span>
              </div>
            </div>

            <div className="hero-orbit orbit-one" />
            <div className="hero-orbit orbit-two" />
          </motion.div>
        </div>

        {/* Statistics */}
        <div className="hero-stats">
          {stats.map((stat, index) => (
            <motion.div
              className="hero-stat-card"
              key={stat.label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: 0.5 + index * 0.1,
              }}
            >
              <span className="hero-stat-number">{stat.value}</span>
              <span className="hero-stat-label">{stat.label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
