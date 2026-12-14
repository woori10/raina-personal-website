import { Button } from "@/components/ui/button";
import { ExternalLink } from "lucide-react";
import Image from "next/image";
import { FaGithub } from "react-icons/fa6";

type Props = {
  title: string;
  image: string;
  description: string;
  techStack: string[];
  githubUrl?: string;
  liveUrl?: string;
  onSelect?: () => void;
};

const ProjectCard = ({
  title,
  image,
  description,
  techStack,
  githubUrl,
  liveUrl,
  onSelect,
}: Props) => {
  return (
    <div
      onClick={onSelect}
      className="group relative cursor-pointer bg-white border border-blue-100 dark:border-blue-950/60 dark:bg-slate-900 shadow-md rounded-2xl overflow-hidden hover:scale-105 transition-all"
    >
      {/* image */}
      <div className="relative h-48 overflow-hidden">
        <Image
          alt={title}
          src={image}
          width={400}
          height={400}
          className="w-full object-cover"
        />
      </div>
      {/* main content */}
      <div className="p-6">
        <h3 className="text-lg text-gray-900 dark:text-white font-semibold mb-2">
          {title}
        </h3>
        <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
          {description}
        </p>
        {/* tech stack */}
        <div className="flex flex-wrap gap-2 mb-6">
          {techStack.map((tech) => {
            return (
              <span
                key={tech}
                className="text-xs px-3 py-1 rounded-full bg-blue-600/80 text-white font-medium"
              >
                {tech}
              </span>
            );
          })}
        </div>
        {/* buttons */}
        <div className="flex gap-3" onClick={(e) => e.stopPropagation()}>
          {liveUrl && (
            <Button
              asChild
              size={"sm"}
              className="flex-1 py-4 rounded-lg bg-blue-600 hover:bg-blue-700 text-white dark:bg-blue-500 dark:hover:bg-blue-600 dark:text-white"
            >
              <a href={liveUrl} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="w-4 h-4 mr-2" />
                Live Demo
              </a>
            </Button>
          )}
          {githubUrl && (
            <Button
              asChild
              size={"sm"}
              variant={liveUrl ? "outline" : "default"}
              className={`flex-1 py-4 rounded-lg ${
                liveUrl
                  ? "border-blue-200 text-blue-950 hover:bg-blue-50 dark:border-blue-800 dark:text-white dark:hover:bg-blue-950/60"
                  : "bg-blue-600 hover:bg-blue-700 text-white dark:bg-blue-500 dark:hover:bg-blue-600 dark:text-white"
              }`}
            >
              <a href={githubUrl} target="_blank" rel="noopener noreferrer">
                <FaGithub className="w-4 h-4 mr-2" />
                GitHub
              </a>
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
