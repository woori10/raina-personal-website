"use client";

import { useEffect } from "react";
import About from "./About/About";
import Contact from "./Contact/Contact";
import Experience from "./Experience/Experience";
import Hero from "./Hero/Hero";
import Project from "./Project/Project";
import WorkExperience from "./WorkExperience/WorkExperience";

import AOS from "aos";
import "aos/dist/aos.css";

const Home = () => {
  useEffect(() => {
    const initAOS = async () => {
      AOS.init({
        duration: 1000,
        easing: "ease",
        once: true,
        anchorPlacement: "top-bottom",
      });
    };
    initAOS();
  }, []);

  return (
    <div className="overflow-x-hidden">
      {/* <p>Home Page</p> */}
      <Hero />
      <About />
      {/* <Skills /> */}
      <WorkExperience />
      <Experience />
      <Project />
      <Contact />
    </div>
  );
};

export default Home;
