"use client";

import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";
import { TypeAnimation } from "react-type-animation";

const Hero = () => {
  return (
    <section id="hero">
      <div
        className="relative min-h-screen px-4 md:px-16
        bg-linear-to-t from-blue-50 via-blue-100 to-blue-200
        flex items-center justify-center overflow-hidden
        dark:bg-linear-to-t dark:from-slate-950 dark:via-blue-950 dark:to-slate-900"
      >
        {/* Content */}
        <div className="relative z-10 text-center pt-24 md:pt-16">
          {/* sub title */}
          <div data-aos="fade-up" className="sm:mb-6">
            <span
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border border-blue-200/60 dark:border-blue-900/60 text-sm text-gray-700 dark:text-gray-200 mb-8 shadow-sm"
            >
              <span className="w-2 h-2 rounded-full bg-green-500"></span>
              Available for Internship 2027
            </span>
          </div>
          {/* title */}
          <h1
            data-aos="fade-up"
            data-aos-delay="100"
            className="text-5xl md:text-6xl lg:text-7xl text-blue-950 dark:text-white font-bold mb-6"
          >
            Raina Disa Wibowo
          </h1>
          {/* typewrite effect */}
          <div
            data-aos="fade-up"
            data-aos-delay="200"
            className="text-xl sm:text-2xl md:text-3xl text-blue-950 dark:text-white font-semibold mb-4 sm:mb-8 h-12"
          >
            <TypeAnimation
              sequence={[
                "Web Developer",
                2000,
                "Software Engineer",
                2000,
                "Information Technology",
                2000,
              ]}
              wrapper="span"
              speed={50}
              repeat={Infinity}
              className="font-mono"
            />
          </div>
          {/* description */}
          <p
            data-aos="fade-up"
            data-aos-delay="300"
            className="text-sm sm:text-base md:text-lg lg:text-xl leading-loose text-blue-950 dark:text-gray-200 max-w-2xl px-16 md:px-0 mx-auto mb-10"
          >
            Enthusiastic about building modern digital solutions through web
            development, software engineering, and information systems.
          </p>
          {/* buttons */}
          <div
            data-aos="fade-up"
            data-aos-delay="400"
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Button
              size={"lg"}
              asChild
              className="w-fit mx-auto sm:mx-0 bg-blue-600 hover:bg-blue-700 text-white dark:bg-blue-500 dark:hover:bg-blue-600 dark:text-white font-medium shadow-md cursor-pointer transition-all"
            >
              <a
                href="/cv/CV_Raina_Disa_Wibowo.pdf"
                target="_blank"
                rel="noopener noreferrer"
              ><Download className="w-5 h-5 mr-2" />
                Download CV
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
