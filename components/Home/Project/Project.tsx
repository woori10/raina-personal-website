"use client";

import SectionHeading from "@/components/Helper/SectionHeading";
import { ProjectItem, projects } from "@/data";
import { useState } from "react";
import ProjectCard from "./ProjectCard";
import ProjectModal from "./ProjectModal";

const Project = () => {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null,
  );
  return (
    <section id="project">
      <div className="py-28 px-4 md:px-16 bg-linear-to-t from-violet-50 via-violet-100 to-violet-200 dark:bg-linear-to-t dark:from-slate-950 dark:via-violet-950 dark:to-slate-900">
        <SectionHeading
          title_1="Featured"
          title_2="Project"
          description="A  selection of my recent project"
        />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 w-[80%] mx-auto">
          {projects.map((project, index) => {
            return (
              <div
                data-aos="fade-up"
                data-aos-delay={index * 100}
                data-aos-anchor-placement="top-center"
                key={index}
              >
                <ProjectCard
                  title={project.title}
                  image={project.image}
                  description={project.description}
                  techStack={project.techStack}
                  githubUrl={project.githubUrl}
                  liveUrl={project.liveUrl}
                  onSelect={() => setSelectedProject(project)}
                />
              </div>
            );
          })}
        </div>

        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      </div>
    </section>
  );
};

export default Project;
