import { motion } from "framer-motion";
import { certifications, education } from "../../constants";
import { SectionWrapper } from "../../hoc";
import { fadeIn } from "../../utils/motion";
import { Header } from "../atoms/Header";

export const Education = SectionWrapper(function EducationSection() {
  return (
    <>
      <Header useMotion p="Academic background" h2="Education." />
      <motion.article variants={fadeIn("", "tween", 0, 0.4)} className="glass-card mt-8 max-w-3xl rounded-2xl p-6">
        <h3 className="text-xl font-bold">{education.degree}</h3>
        <p className="mt-1 font-semibold text-[#d0bdff]">{education.institution}</p>
        <p className="mt-1 text-sm text-secondary">{education.date}</p>
        <p className="mt-4 text-secondary">{education.details}</p>
      </motion.article>
    </>
  );
}, "education");

export const Certifications = SectionWrapper(function CertificationSection() {
  return (
    <>
      <Header useMotion p="Professional development" h2="Certifications." />
      <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {certifications.map(({ title, issuer, date, preview, verification }) => (
          <motion.article key={title} variants={fadeIn("", "tween", 0, 0.4)} className="achievement-badge rounded-2xl p-6">
            <p className="text-sm font-semibold text-[#c5afff]">{issuer}</p>
            <h3 className="mt-2 text-lg font-bold">{title}</h3>
            <p className="mt-2 text-secondary">{date}</p>
            {preview && <a href={preview}><img className="mt-4 rounded-lg" src={preview} alt={title + " certificate"} loading="lazy" /></a>}
            {verification && <a href={verification} className="mt-4 inline-block text-[#d7c8ff] underline">Verify credential</a>}
          </motion.article>
        ))}
      </div>
    </>
  );
}, "certifications");
