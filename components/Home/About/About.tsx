import SectionHeading from "@/components/Helper/SectionHeading";
import { highlights } from "@/data";
import Image from "next/image";

const About = () => {
  return (
    <section id="about">
      <div className="py-28 px-4 md:px-16 bg-linear-to-b from-violet-50 via-violet-100 to-violet-200 dark:bg-linear-to-b dark:from-slate-950 dark:via-violet-950 dark:to-slate-900">
        {/* section heading */}
        <SectionHeading
          title_1="About"
          title_2="Me"
          description="Get to know the developer behind the code"
        />
        <div className="grid w-[75%] mx-auto lg:grid-cols-2 gap-16 items-center">
          {/* image */}
          <div
            data-aos="fade-right"
            data-aos-delay="0"
            data-aos-anchor-placement="top-center"
            className="relative"
          >
            <div className="aspect-square rounded-2xl overflow-hidden p-2">
              <Image
                alt="profile"
                src={"/images/image.png"}
                width={450}
                height={400}
                className="
                h-full w-full object-cover
                border border-violet-200 dark:border-violet-900/60
                shadow-xl
                rounded-full
                "
              />
            </div>
          </div>
          {/* content */}
          <div
            data-aos="fade-left"
            data-aos-delay="150"
            data-aos-anchor-placement="top-center"
            className="space-y-6"
          >
            <h3 className="text-xl text-violet-950 dark:text-white font-bold text-center md:text-left">
              A seventh-semester Software Engineering Technology student at IPB
              University
            </h3>
            <p className="text-violet-950 dark:dark:text-gray-100 leading-relaxed text-justify">
              Software Engineering Technology student who experienced in{" "}
              <span className="font-bold">developing web projects </span> from{" "}
              <span className="font-bold">user requirement analysis</span> to{" "}
              <span className="font-bold">implementing functional</span> and{" "}
              <span className="font-bold">responsive user interfaces</span>{" "}
              using modern web technologies.
            </p>
            <p className="text-violet-950 dark:dark:text-gray-100 leading-relaxed text-justify">
              Actively involved in organizations and committees, demonstrating
              strong leadership, communication, and teamwork skills
            </p>
            {/* highligth */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              {highlights.map((item) => {
                return (
                  <div
                    key={item.text}
                    className="flex items-center gap-3 text-sm"
                  >
                    <div className="w-8 h-8 rounded-lg bg-white dark:bg-slate-800 border border-violet-200/60 dark:border-violet-900/50 flex items-center justify-center shadow-sm">
                      <item.icon className="w-4 h-4 text-violet-600 dark:text-violet-400" />
                    </div>
                    <span className="text-violet-950 dark:text-white">
                      {item.text}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
