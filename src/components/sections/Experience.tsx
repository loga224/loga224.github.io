import { useReducedMotion } from "framer-motion";
import { VerticalTimeline, VerticalTimelineElement } from "react-vertical-timeline-component";
import "react-vertical-timeline-component/style.min.css";
import { experiences } from "../../constants";
import { SectionWrapper } from "../../hoc";

function Experience() {
  const reducedMotion = useReducedMotion();
  return (
    <>
      <h2 className="portfolio-heading">Work Experience<span>.</span></h2>
      <div className="mt-10">
        <VerticalTimeline animate={!reducedMotion}>
          {experiences.map(({ title, companyName, date, icon, points }) => (
            <VerticalTimelineElement key={companyName}
              date={date} iconStyle={{ background: "#42277b" }}
              icon={<span className="grid h-full w-full place-items-center text-[11px] font-bold xl:text-sm" aria-hidden="true">{icon}</span>}
            >
              <h3 className="text-xl font-bold">{title}</h3>
              <p className="text-secondary">{companyName}</p>
              <ul className="ml-5 mt-4 list-disc space-y-2 text-sm">
                {points.map((point) => <li key={point}>{point}</li>)}
              </ul>
            </VerticalTimelineElement>
          ))}
        </VerticalTimeline>
      </div>
    </>
  );
}

export default SectionWrapper(Experience, "work");
