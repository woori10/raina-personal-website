"use client";

import SectionHeading from "@/components/Helper/SectionHeading";
import ExperienceModal from "@/components/Home/Experience/ExperienceModal";
import { organizationExperiences } from "@/data";
import { Briefcase, ClipboardList } from "lucide-react";
import { useState } from "react";

const Experience = () => {
  const [selectedExperience, setSelectedExperience] = useState<any>(null);
  const [currentImage, setCurrentImage] = useState(0);

  return (
    <section id="organization">
      <div className="py-28 px-4 md:px-16 bg-linear-to-b from-violet-50 via-violet-100 to-violet-200 dark:bg-linear-to-b dark:from-slate-950 dark:via-violet-950 dark:to-slate-900">
        <SectionHeading
          title_1="Experience "
          title_2="Organization"
          description="My Organization background"
        />

        <div className="relative px-6 max-w-4xl mx-auto">
          {/* timeline line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-violet-300 dark:bg-violet-800 md:-translate-x-1/2"></div>

          {/* EXPERIENCE CARD */}
          {organizationExperiences.map((item, index) => {
            return (
              <div
                data-aos="zoom-in"
                data-aos-delay={index * 100}
                data-aos-anchor-placement="top-center"
                key={index}
                className={`relative flex flex-col md:flex-row gap-8 mb-12 ${index % 2 === 0 ? "md:flex-row-reverse" : ""
                  }`}
              >
                {/* timeline node */}
                <div className="absolute left-4 md:left-1/2 w-8 h-8 -translate-x-1/2 rounded-full bg-white dark:bg-slate-900 border border-violet-400 dark:border-violet-600 flex justify-center items-center z-10 shadow-sm">
                  {item.type === "work" ? (
                    <Briefcase className="w-4 h-4 text-violet-600 dark:text-violet-400" />
                  ) : (
                    <ClipboardList className="w-4 h-4 text-violet-600 dark:text-violet-400" />
                  )}
                </div>

                {/* content */}
                <div className="ml-16 md:ml-0 md:w-[calc(50%-2rem)]">
                  <div
                    onClick={() => {
                      setSelectedExperience(item);
                      setCurrentImage(0);
                    }}
                    className="cursor-pointer bg-white dark:bg-slate-900 border border-violet-100 dark:border-violet-950/60 shadow-md rounded-xl p-6 hover:scale-105 transition-all duration-300"
                  >
                    <div className="flex items-center gap-2 text-xs mb-4">
                      <span className="px-3 py-1 rounded-full bg-slate-700 text-white dark:bg-violet-500/80 font-medium">
                        {item.period}
                      </span>
                    </div>

                    <h3 className="text-xl font-semibold mb-3 text-gray-800 dark:text-white">{item.title}</h3>

                    <p className="text-violet-950 dark:text-violet-400 font-semibold text-sm font-light mb-3">
                      {item.organization}
                    </p>

                    <p className="text-muted-foreground text-sm text-justify">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="hidden md:block md:w-[calc(50%-2rem)]"></div>
              </div>
            );
          })}

          {/* MODAL */}
          <ExperienceModal
            experience={selectedExperience}
            currentImage={currentImage}
            setCurrentImage={setCurrentImage}
            onClose={() => setSelectedExperience(null)}
          />
        </div>
      </div>
    </section>
  );
};

export default Experience;
