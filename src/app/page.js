import About from "@/components/About";
import Experince from "@/components/Experince";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import React from "react";
import Link from "next/link";
import { FaArrowUp } from "react-icons/fa";

import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Skills from "@/components/Skills";


const page = () => {
  return (
    <div
      className="dark:bg-black, dark:text-white text-white  snap-y snap-mandatory
    overflow-scroll z-0"
    >
      {/* navbar   */}
      <Navbar />

      <section id="hero" className="snap-start ">
        <Hero />
      </section>

      <section id="about" className="snap-center py-16 lg:py-20 lg:pt-[10rem] ">
        <About />
      </section>

      {/* experince */}

      <section id="experince" className="snap-center">
        <Experince />
      </section>

    

{/* <section
  id="skills"
  className="py-24 px-6 md:px-12 lg:px-24"
>
  <div className="max-w-6xl mx-auto">

    <div className="text-center mb-16">
      <h1 className="uppercase tracking-[0.35em] text-gray-500 text-4xl font-bold">
        Skills
      </h1>

      <h2 className="mt-6 text-4xl font-extrabold dark:text-white text-gray-900">
        Technologies I Work With
      </h2>

      <p className="mt-4 max-w-2xl mx-auto text-gray-600 dark:text-gray-400 leading-relaxed">
        My core frontend stack focuses on building modern, responsive and
        accessible web applications using React, Next.js and Tailwind CSS.
        Hover over each technology to view my proficiency.
      </p>
    </div>


  </div>
</section>  */}

<section
  id="skills"
  className="py-24 px-6 md:px-12 lg:px-24"
>
  <div className="max-w-6xl mx-auto">

    <div className="text-center mb-16">
      <h1 className="uppercase tracking-[0.35em] text-gray-500 text-4xl font-bold">
        Skills
      </h1>

      <h2 className="mt-6 text-4xl font-extrabold dark:text-white text-gray-900">
        Technologies I Work With
      </h2>

      <p className="mt-4 max-w-2xl mx-auto text-gray-600 dark:text-gray-400 leading-relaxed">
        My core frontend stack focuses on building modern, responsive and
        accessible web applications using React, Next.js and Tailwind CSS.
        Hover over each technology to view my proficiency.
      </p>
    </div>

    <Skills />

  </div>
</section>




      <section
        id="project"
        className="snap-center 
       lg:py-20 lg:pt-[5rem]
      "
      >
        {/* <Projects /> */}
      </section>

      <section
        id="contact"
        className="snap-center
       lg:py-0 lg:pt-[5rem]
      "
      >
        <Contact />{" "}
      </section>

      {/* scroll to the top */}
      <Link href="#hero">
        <div
          className="w-[10px] rounded-full px-4 py-2 bg-[#a33131] ring-4 hover:ring-blue-600 md:px-6 md:py-4 md:bg-[#3177A3] 
         items-center justify-center md:ring-8 md:hover:ring-neutral-600 lg:bg-black dark:lg:bg-white 
         flex fixed
          right-10 md:right-16 bottom-8 md:bottom-12"
        >
          <span className="font-bold ">
            <FaArrowUp className="dark:lg:text-black" />
          </span>
        </div>
      </Link>


      <Footer />
    </div>
  );
};

export default page;
