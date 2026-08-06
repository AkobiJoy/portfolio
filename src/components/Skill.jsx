"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const Skill = ({ image, name, level, directionLeft }) => {
  return (
    <div className="group relative flex flex-col items-center cursor-pointer">
      <motion.div
        initial={{
          x: directionLeft ? -100 : 100,
          opacity: 0,
        }}
        whileInView={{
          x: 0,
          opacity: 1,
        }}
        transition={{ duration: 0.6 }}
        whileHover={{
          y: -8,
          scale: 1.05,
        }}
        className="relative bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 hover:border-[#53FFAA]/40 transition p-6"
      >
        <Image
          src={image}
          width={90}
          height={90}
          alt={name}
          className="rounded-full w-24 h-24 object-contain border border-gray-700 p-4 bg-[#1f2937]"
        />

        {/* Hover Overlay */}
        <div
          className="
            absolute inset-0 rounded-2xl
            bg-[#53FFAA]/90
            opacity-0
            group-hover:opacity-100
            transition
            flex items-center justify-center
          "
        >
          <p className="text-black font-bold uppercase tracking-wider">
            {level}
          </p>
        </div>
      </motion.div>

      {/* Skill name */}
      <p className="mt-4 text-white font-medium">
        {name}
      </p>
    </div>
  );
};

export default Skill;