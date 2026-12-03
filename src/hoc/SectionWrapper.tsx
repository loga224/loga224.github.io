import { motion, useReducedMotion } from "framer-motion";

import { styles } from "../constants/styles";

interface Props {
  Component: React.ElementType;
  idName: string;
}

const SectionWrapper = (
  Component: Props["Component"],
  idName: Props["idName"]
) =>
  function HOC() {
    const reducedMotion = useReducedMotion();
    return (
      <motion.section
        initial={reducedMotion ? false : "hidden"}
        whileInView="show"
        viewport={{ once: true, amount: "some" }}
        className={`${styles.padding} relative z-0 mx-auto scroll-mt-20 max-w-7xl`}
        id={idName}
      >


        <Component />
      </motion.section>
    );
  };

export default SectionWrapper;
