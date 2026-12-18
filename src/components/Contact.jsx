// import { useState } from "react";
// import { FiArrowUpRight, FiMail, FiMapPin } from "react-icons/fi";
// import { profile } from "../data/portfolio";
// import SectionHeading from "./SectionHeading";

// export default function Contact() {
//   const [sent,setSent] = useState(false);
//   const [form,setForm] = useState({name:"",email:"",message:""});
//   const update = e => setForm({...form,[e.target.name]:e.target.value});
//   const submit = e => {
//     e.preventDefault();
//     const subject = encodeURIComponent(`Portfolio inquiry from ${form.name}`);
//     const body = encodeURIComponent(`${form.message}\n\nFrom: ${form.name}\nEmail: ${form.email}`);
//     window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
//     setSent(true);
//   };
//   return <section id="contact" className="section-pad bg-ink text-white"><div className="container-shell">
//     <div className="grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
//       <div><SectionHeading eyebrow="Start a conversation" title="Have a mobile product in mind?" description="Tell me a little about your idea, your team or the challenge you are solving. I would love to hear about it." light/></div>
//       <div className="rounded-2xl bg-white p-6 text-ink sm:p-8">
//         <form onSubmit={submit} className="grid gap-5">
//           <div className="grid gap-5 sm:grid-cols-2">
//             <label className="form-label">Name<input required name="name" value={form.name} onChange={update} className="form-input" placeholder="Your name"/></label>
//             <label className="form-label">Email<input required type="email" name="email" value={form.email} onChange={update} className="form-input" placeholder="you@example.com"/></label>
//           </div>
//           <label className="form-label">Project details<textarea required rows="5" name="message" value={form.message} onChange={update} className="form-input resize-y" placeholder="Tell me about your project..."/></label>
//           <button className="btn-primary w-fit" type="submit">Send inquiry <FiArrowUpRight/></button>
//           {sent && <p className="text-xs text-green-700">Your email app should open with the message ready to send.</p>}
//         </form>
//       </div>
//     </div>
//     <div className="mt-14 flex flex-wrap gap-6 border-t border-white/15 pt-7 text-sm text-white/70"><a className="inline-flex items-center gap-2 hover:text-white" href={`mailto:${profile.email}`}><FiMail/>{profile.email}</a><span className="inline-flex items-center gap-2"><FiMapPin/>{profile.location}</span></div>
//   </div></section>;
// }


import { useState } from "react";
import {
  FiArrowUpRight,
  FiMail,
  FiMapPin,
  FiSend,
  FiMessageCircle,
} from "react-icons/fi";

import { profile } from "../data/portfolio";
import SectionHeading from "./SectionHeading";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [ready, setReady] = useState(false);

  const update = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const submit = (e) => {
    e.preventDefault();

    const subject = encodeURIComponent(
      `Portfolio inquiry from ${form.name}`
    );

    const body = encodeURIComponent(
      `${form.message}\n\nFrom: ${form.name}\nEmail: ${form.email}`
    );

    window.location.href =
      `mailto:${profile.email}?subject=${subject}&body=${body}`;

    setReady(true);
  };

  return (
    <section id="contact" className="contact-section section-pad">
      <div className="container-shell">

        <SectionHeading
          eyebrow="Let's Connect"
          title="Let's build something meaningful together."
          description="Have an opportunity, a project idea, or looking for a Flutter developer? I'd be happy to hear from you."
          light
        />

        <div className="contact-grid">

          {/* Contact Information */}

          <div className="contact-info">

            <div className="contact-intro-icon">
              <FiMessageCircle />
            </div>

            <h3>
              Have an opportunity
              <span> in mind?</span>
            </h3>

            <p>
              I'm open to Flutter development opportunities,
              collaboration, and interesting mobile projects.
              Let's connect and discuss how I can contribute.
            </p>

            <div className="contact-details">

              <a
                href={`mailto:${profile.email}`}
                className="contact-detail"
              >
                <span className="contact-detail-icon">
                  <FiMail />
                </span>

                <span>
                  <small>Email me</small>
                  <strong>{profile.email}</strong>
                </span>

                <FiArrowUpRight className="contact-detail-arrow" />
              </a>

              <div className="contact-detail">
                <span className="contact-detail-icon">
                  <FiMapPin />
                </span>

                <span>
                  <small>Location</small>
                  <strong>{profile.location}</strong>
                </span>
              </div>

            </div>

            <div className="contact-availability">
              <span />
              Open to new opportunities
            </div>

          </div>

          {/* Contact Form */}

          <div className="contact-form-card">

            <div className="contact-form-heading">
              <div>
                <span>GET IN TOUCH</span>
                <h3>Send me a message</h3>
              </div>

              <FiSend />
            </div>

            <form onSubmit={submit} className="contact-form">

              <label>
                Your Name
                <input
                  required
                  name="name"
                  value={form.name}
                  onChange={update}
                  placeholder="Enter your name"
                />
              </label>

              <label>
                Your Email
                <input
                  required
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={update}
                  placeholder="you@example.com"
                />
              </label>

              <label>
                Your Message
                <textarea
                  required
                  rows="5"
                  name="message"
                  value={form.message}
                  onChange={update}
                  placeholder="Tell me about your opportunity or project..."
                />
              </label>

              <button type="submit" className="contact-submit">
                Prepare Message
                <FiArrowUpRight />
              </button>

              {ready && (
                <p className="contact-feedback">
                  Your email application should open with your
                  message prepared. Please review and send it.
                </p>
              )}

            </form>
          </div>

        </div>

        <div className="contact-bottom">
          <span>THARAA IBRAHEM</span>
          <span>Flutter Developer · Tartous, Syria</span>
        </div>

      </div>
    </section>
  );
}
