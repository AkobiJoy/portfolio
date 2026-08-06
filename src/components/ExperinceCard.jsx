import React from "react";
import { motion } from "framer-motion";
import { IoLogoHtml5 } from "react-icons/io";
import { IoLogoCss3 } from "react-icons/io";
import { FaJsSquare } from "react-icons/fa";
import { FaReact } from "react-icons/fa";
import { RiNextjsFill } from "react-icons/ri";
import { SiMongodb } from "react-icons/si";

const ExperienceCard = ({ experience }) => {
  const { title, company, startDate, skills, description, image } = experience;

  return (
    <article
      className="flex flex-col rounded-lg items-center space-y-4 flex-shrink-0 w-[300px] md:w-[400px] snap-center bg-[#292929] 
      py-12 mt-32 md:mt-[1rem] lg:mt-0 dark:hover:opacity-100 dark:opacity-40 cursor-pointer transition-opacity  duration-500 ease-in-out overflow-hidden"
    >
      <motion.img
        initial={{
          y: -100,
          opacity: 0,
        }}
        transition={{ duration: 1.2 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="w-20 h-20 rounded-full xl:w-[100px] xl:h-[100px] object-cover object-center"
        src={image}
        alt="image"
      />

      <div className="px-6 md:px-10">
        <h4 className="text-sm md:text-base font-light text-gray-300">
          {title}
        </h4>
        <p className="font-bold text-sm md:text-base mt-1 text-gray-100">
          {company}
        </p>

        <div className="flex space-x-2 my-2">
          {skills.map((Skill, index) => (
            <Skill key={index} className="text-2xl" />
          ))}
        </div>

        <p className="uppercase text-sm py-2 text-gray-400">
          Started: {startDate}
        </p>

        <ul className="list-disc space-y-1 ml-4 text-sm text-left text-gray-300">
          {description.map((task, index) => (
            <li key={index}>{task}</li>
          ))}
        </ul>
      </div>
    </article>
  );
};

export default ExperienceCard;

