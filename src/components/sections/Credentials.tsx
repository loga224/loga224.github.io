import { motion } from "framer-motion";
import { certifications, education } from "../../constants";
import { SectionWrapper } from "../../hoc";
import { fadeIn } from "../../utils/motion";

export const Education = SectionWrapper(function EducationSection() {
  return (
    <>
      <h2 className="portfolio-heading">Education<span>.</span></h2>
      <motion.article variants={fadeIn("", "tween", 0, 0.4)} className="glass-card mt-6 max-w-xl rounded-2xl p-5">
        <h3 className="text-xl font-bold">{education.degree}</h3>
        <p className="mt-1 text-secondary">{education.institution}</p>
        <p className="mt-1 text-sm text-secondary">{education.date}</p>
      </motion.article>
    </>
  );
}, "education");

export const Certifications = SectionWrapper(function CertificationSection() {
  return (
    <>
      <h2 className="portfolio-heading">Certifications<span>.</span></h2>
      <div className="mt-6 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {certifications.map(({ title, issuer, date, verification }) => (
          <motion.article key={title} variants={fadeIn("", "tween", 0, 0.4)} className="achievement-badge rounded-2xl p-5">
            <h3 className="text-lg font-bold leading-tight">{title}</h3>
            <p className="mt-2 text-sm text-secondary">{issuer} · {date}</p>
            {verification && <a href={verification} className="footer-link mt-2 inline-block text-sm underline">Verify credential</a>}
          </motion.article>
        ))}
      </div>
    </>
  );
}, "certifications");
