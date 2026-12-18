// import { FiArrowUpRight } from "react-icons/fi";
// import { profile } from "../data/portfolio";

// export default function Footer() {
//   return <footer className="bg-ink px-5 pb-8 text-white"><div className="container-shell flex flex-col justify-between gap-4 border-t border-white/15 pt-6 text-xs text-white/50 sm:flex-row"><span>© {new Date().getFullYear()} {profile.name}. All rights reserved.</span><a href="#home" className="inline-flex items-center gap-2 hover:text-white">Back to top <FiArrowUpRight/></a></div></footer>;
// }


import {
  FiArrowUpRight,
  FiGithub,
  FiLinkedin,
  FiCode,
} from "react-icons/fi";

import { profile } from "../data/portfolio";

export default function Footer() {
  return (
    <footer className="portfolio-footer">

      <div className="container-shell">

        <div className="footer-main">

          <div className="footer-brand">
            <div className="footer-logo">
              <FiCode />
            </div>

            <div>
              <h3>{profile.name}</h3>
              <p>{profile.role}</p>
            </div>
          </div>

          <p className="footer-message">
            Building meaningful mobile experiences
            with Flutter & Dart.
          </p>

          <div className="footer-socials">

            <a
              href="https://github.com/tharaadev"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <FiGithub />
              <span>GitHub</span>
              <FiArrowUpRight />
            </a>

            <a
              href="https://www.linkedin.com/in/tharaa-ibrahem-b737351b4/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <FiLinkedin />
              <span>LinkedIn</span>
              <FiArrowUpRight />
            </a>

          </div>

        </div>

        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} {profile.name}.
            All rights reserved.
          </span>

          <a href="#home">
            Back to top <FiArrowUpRight />
          </a>
        </div>

      </div>

    </footer>
  );
}
