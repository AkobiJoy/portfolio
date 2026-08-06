"use client";
import React from "react";
import Skill from "./Skill";

const skills = [
  {
    image: "/html.svg",
    name: "HTML5",
    level: "Advanced",
  },
  {
    image: "/css.svg",
    name: "CSS3",
    level: "Advanced",
  },
  {
    image: "/javascript.svg",
    name: "JavaScript",
    level: "Advanced",
  },
  {
    image: "/react.svg",
    name: "React",
    level: "Advanced",
  },
  {
    image: "/next.svg",
    name: "Next.js",
    level: "Advanced",
  },
  {
    image: "/tailwind.svg",
    name: "Tailwind CSS",
    level: "Advanced",
  },
  {
    image: "/bootstrap.svg",
    name: "Bootstrap",
    level: "Proficient",
  },
  {
    image: "/git.svg",
    name: "Git",
    level: "Proficient",
  },
  {
    image: "/github.svg",
    name: "GitHub",
    level: "Proficient",
  },
  {
    image: "/vercel.svg",
    name: "Vercel",
    level: "Proficient",
  },
  {
    image: "/mongodb.svg",
    name: "MongoDB",
    level: "Intermediate",
  },
  {
    image: "/vscode.svg",
    name: "VS Code",
    level: "Expert Tool",
  },
];

const Skills = () => {
  return (
  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-8 mt-12">
  {skills.map((skill, index) => (
    <Skill
      key={skill.name}
      image={skill.image}
      name={skill.name}
      level={skill.level}
      directionLeft={index % 2 === 0}
    />
  ))}
</div>
  );
};

export default Skills;

