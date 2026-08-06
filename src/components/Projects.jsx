"use client";
import React from "react";
import { motion } from "framer-motion"; 
const projects = [
  // {
  //   name: "Egoras",
  //   image: "/Egoras.png",
  //   link: "https://dhive.com/",
  //   description:
  //     "A blockchain-based marketplace platform for microloans and decentralized finance.",
  // },
  {
    name: "Flexspacez",
    image: "/flexspacez.png",
    link: "https://flexspacez.com/",
    description:
      "A platform for booking rentable spaces like kitchens, offices, and event venues.",
       tech: ["Php", "Bootstrap", "React"],
  },
  {
    name: "My Loctech Project",
    image: "/loctech.jpg",
    link: "https://nadvice-generator.netlify.app/",
    description:
      "A simple advice generator app built with React.",
    tech: ["React", "JavaScript", "tailwind css", "vite"],
  },
  {
    name: "Dhive",
    image: "/Dhive.png",
    link: "https://dhive.org/",
    description: "Stay tuned for upcoming projects and exciting innovations!",
    tech: ["React", "typescript", "tailwind css", "vite"],
  },


  {
    name: "CubeChat",
    image: "/cubechat.jpg",
    link: "https://dhive.org/",
    description: "Communication without location.!",
    featured: true, 
    tech: ["Vite", "Tailwind", "React"], 
  },
];








const Projects = () => {
  return (
    <section className=" text-white py-20 px-6 md:px-16 lg:px-[10rem]">
      {/* <h2 className="text-4xl md:text-5xl font-extrabold text-center mb-16 tracking-wide uppercase text-white
       text-transparent bg-clip-text">
        Featured Projects
      </h2> */}

      <h1 className=" buttom-20 uppercase tracking-[20px] text-gray-500 text-4xl text-center mb-16 font-bold">
      Featured Projects
      </h1>

      <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, index) => (
          <motion.a
            key={index}
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05, y: -5 }}
            whileTap={{ scale: 0.97 }}
            className="group bg-white/5 border border-white/10 backdrop-blur-xl rounded-3xl shadow-xl transition-all duration-300 overflow-hidden 
            hover:shadow-[0_8px_30px_rgb(255,255,255,0.12)]"
          >
            <div className="overflow-hidden">
              <img
                src={project.image}
                alt={project.name}
                className="w-full h-56 object-cover transition-transform duration-300 group-hover:scale-105 rounded"
              />
            </div>
            <div className="p-6 space-y-3">
              <h3 className="text-2xl font-bold text-white tracking-wide">
                {project.name}
              </h3>
              <p className="text-sm text-gray-300 leading-relaxed">
                {project.description}
              </p>

              <p className="text-sm text-gray-300 leading-relaxed">
                {project.tech && project.tech.length > 0 && (
                  <span className="font-semibold">Tech Stack: </span>
                )}
                {project.tech && project.tech.length > 0 && project.tech.join(", ")}
              </p>
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  );
};

export default Projects;

