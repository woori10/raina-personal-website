"use client";

import { Button } from "@/components/ui/button";
import { ProjectItem } from "@/data";
import { ExternalLink, X } from "lucide-react";
import Image from "next/image";
import { useEffect } from "react";
import { FaGithub } from "react-icons/fa6";

type ProjectModalProps = {
  project: ProjectItem | null;
  onClose: () => void;
};

const ProjectModal = ({ project, onClose }: ProjectModalProps) => {
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-[999] flex items-center justify-center bg-black/70 backdrop-blur-sm px-4 py-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative flex flex-col w-full max-w-xl lg:max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white dark:bg-slate-900 border border-blue-200/50 dark:border-blue-900/50 shadow-2xl"
      >
        <button
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 z-20 rounded-full bg-white/85 dark:bg-slate-800/85 backdrop-blur-sm p-2 text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white shadow-md transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* TOP - IMAGE */}
        <div className="relative w-full aspect-video shrink-0 bg-blue-100/50 dark:bg-slate-800">
          <Image
            src={project.image}
            alt={project.title}
            fill
            className="object-cover object-top"
          />
        </div>

        {/* BOTTOM - FULL CONTENT */}
        <div className="p-6 sm:p-8 flex flex-col">
          <h2 className="text-2xl sm:text-3xl font-bold mb-3 text-gray-900 dark:text-white">
            {project.title}
          </h2>

          <p className="text-sm sm:text-base leading-relaxed text-blue-950 dark:text-gray-200 whitespace-pre-line mb-6">
            {project.description}
          </p>

          {/* TECH STACK */}
          <div className="flex flex-wrap gap-2 mb-6">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="text-xs px-3 py-1 rounded-full bg-blue-600/80 text-white font-medium"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* ACTION BUTTONS */}
          {(project.liveUrl || project.githubUrl) && (
            <div className="flex gap-3">
              {project.liveUrl && (
                <Button
                  asChild
                  size="sm"
                  className="flex-1 py-4 rounded-lg bg-blue-600 hover:bg-blue-700 text-white dark:bg-blue-500 dark:hover:bg-blue-600 dark:text-white"
                >
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Live Demo
                  </a>
                </Button>
              )}
              {project.githubUrl && (
                <Button
                  asChild
                  size="sm"
                  variant={project.liveUrl ? "outline" : "default"}
                  className={`flex-1 py-4 rounded-lg ${
                    project.liveUrl
                      ? "border-blue-200 text-blue-950 hover:bg-blue-50 dark:border-blue-800 dark:text-white dark:hover:bg-blue-950/60"
                      : "bg-blue-600 hover:bg-blue-700 text-white dark:bg-blue-500 dark:hover:bg-blue-600 dark:text-white"
                  }`}
                >
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FaGithub className="w-4 h-4 mr-2" />
                    GitHub
                  </a>
                </Button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectModal;
