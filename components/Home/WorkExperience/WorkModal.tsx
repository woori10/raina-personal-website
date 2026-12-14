"use client";

import { ExperienceItem } from "@/data";
import { CheckCircle2, ChevronLeft, ChevronRight, X } from "lucide-react";
import Image from "next/image";
import { useEffect } from "react";

type WorkModalProps = {
  experience: ExperienceItem | null;
  currentImage: number;
  setCurrentImage: React.Dispatch<React.SetStateAction<number>>;
  onClose: () => void;
};

const WorkModal = ({
  experience,
  currentImage,
  setCurrentImage,
  onClose,
}: WorkModalProps) => {
  useEffect(() => {
    if (!experience) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [experience, onClose]);

  if (!experience) return null;

  const validImages = (experience.images ?? []).filter(
    (img) => Boolean(img) && img !== "/experiences/" && !img.endsWith("/"),
  );
  const hasImages = validImages.length > 0;

  const nextImage = () => {
    if (validImages.length <= 1) return;
    setCurrentImage((prev) => (prev === validImages.length - 1 ? 0 : prev + 1));
  };

  const prevImage = () => {
    if (validImages.length <= 1) return;
    setCurrentImage((prev) => (prev === 0 ? validImages.length - 1 : prev - 1));
  };

  const imageSrc = validImages[currentImage] || validImages[0];

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-[999] flex items-center justify-center bg-black/70 backdrop-blur-sm px-4 py-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`relative w-full ${
          hasImages ? "max-w-4xl" : "max-w-2xl"
        } max-h-[90vh] overflow-y-auto rounded-3xl bg-white dark:bg-slate-900 border border-blue-200/50 dark:border-blue-900/50 shadow-2xl`}
      >
        <button
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-5 right-5 z-20 rounded-full bg-white/80 dark:bg-slate-800/80 p-1.5 text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className={hasImages ? "grid lg:grid-cols-2" : ""}>
          {/* LEFT SIDE - IMAGE (only shown when valid images exist) */}
          {hasImages && imageSrc && (
            <div className="relative h-[280px] lg:h-full min-h-[320px] bg-blue-100/50 dark:bg-slate-800">
              <Image
                src={imageSrc}
                alt={experience.title}
                fill
                className="object-cover"
              />

              {validImages.length > 1 && (
                <>
                  <button
                    onClick={prevImage}
                    aria-label="Previous image"
                    className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 dark:bg-slate-800/80 p-2 rounded-full border border-blue-200 dark:border-blue-800 hover:scale-105 transition-all"
                  >
                    <ChevronLeft className="w-5 h-5 text-gray-800 dark:text-gray-200" />
                  </button>

                  <button
                    onClick={nextImage}
                    aria-label="Next image"
                    className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 dark:bg-slate-800/80 p-2 rounded-full border border-blue-200 dark:border-blue-800 hover:scale-105 transition-all"
                  >
                    <ChevronRight className="w-5 h-5 text-gray-800 dark:text-gray-200" />
                  </button>
                </>
              )}
            </div>
          )}

          {/* RIGHT SIDE - CONTENT */}
          <div className="p-8 flex flex-col justify-center">
            <span className="w-fit px-3 py-1 rounded-full text-xs bg-blue-950 text-white dark:bg-blue-500/80 font-medium mb-4">
              {experience.period}
            </span>

            <h2 className="text-2xl lg:text-3xl font-bold mb-2 text-gray-900 dark:text-white pr-8">
              {experience.title}
            </h2>

            <p className="text-sm text-blue-950 dark:text-blue-400 font-medium mb-4">
              {experience.organization}
            </p>

            <p className="text-sm lg:text-base leading-relaxed text-blue-950 dark:text-gray-200 whitespace-pre-line">
              {experience.description}
            </p>

            {experience.list && experience.list.length > 0 && (
              <div className="mt-5 pt-4 border-t border-blue-100 dark:border-blue-900/50">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-blue-700 dark:text-blue-400 mb-3">
                  Key Highlights
                </h3>
                <ul className="space-y-2.5">
                  {experience.list.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-gray-700 dark:text-gray-300"
                    >
                      <CheckCircle2 className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {experience.technologies && experience.technologies.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-6">
                {experience.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="text-xs px-3 py-1 rounded-full bg-blue-600/80 text-white font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default WorkModal;
