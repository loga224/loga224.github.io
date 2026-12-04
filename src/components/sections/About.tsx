import React from 'react';
import Tilt from 'react-parallax-tilt';
import { motion, useReducedMotion } from 'framer-motion';

import { services } from '../../constants';
import { SectionWrapper } from '../../hoc';
import { fadeIn } from '../../utils/motion';
import { config } from '../../constants/config';
import { Header } from '../atoms/Header';

interface IServiceCard {
  index: number;
  title: string;
  icon: string;
}

const ServiceCard: React.FC<IServiceCard> = ({ index, title, icon }) => {
  const reducedMotion = useReducedMotion();
  return (
    <Tilt
      glareEnable={!reducedMotion}
      tiltEnable={!reducedMotion}
      tiltMaxAngleX={20}
      tiltMaxAngleY={20}
      glareColor="#915EFF"
      glareMaxOpacity={0.15}
      perspective={800}
    >
      <div className="w-full">
        <motion.div
          variants={fadeIn('right', 'spring', index * 0.1, 0.75)}
          className="gradient-border shadow-card w-full rounded-[20px]"
        >
          <div
            className="bg-tertiary flex min-h-[190px] flex-col items-center justify-evenly rounded-[20px] px-3 py-5"
            style={{ transformStyle: 'preserve-3d' }}
          >
            <img
              src={icon}
              alt=""
              className="h-16 w-16 object-contain"
              style={{ transform: 'translateZ(30px)' }}
            />

            <h3
              className="text-center text-base sm:text-xl font-bold text-white"
              style={{ transform: 'translateZ(20px)' }}
            >
              {title}
            </h3>
          </div>
        </motion.div>
      </div>
    </Tilt>
  );
};

const About = () => {
  return (
    <>
      <Header useMotion={true} {...config.sections.about} />

      <motion.p
        variants={fadeIn('', '', 0.1, 1)}
        className="text-secondary mt-4 max-w-3xl text-[17px] leading-[30px]"
      >
        {config.sections.about.content}
      </motion.p>

      <div className="mt-6 max-w-3xl space-y-2 text-secondary">
        <h3 className="text-xl font-semibold text-white">Roles I’m targeting</h3>
        <p>Healthcare Integration Engineer, Healthcare Interoperability Engineer, HL7 Interface Engineer, FHIR Developer, Healthcare Software Developer and Healthcare API Developer.</p>
        <p>I’m also interested in Clinical Systems Integration Engineer, Healthcare Interface Analyst, PACS/DICOM Integration Engineer, HIE Integration Engineer and Healthcare Claims Integration Developer roles.</p>
      </div>
      <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {services.map((service, index) => (
          <ServiceCard key={service.title} index={index} {...service} />
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(About, 'about');
