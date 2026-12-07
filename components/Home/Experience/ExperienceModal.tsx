"use client";

import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Image from "next/image";

type ExperienceModalProps = {
  experience: any;
  currentImage: number;
  setCurrentImage: React.Dispatch<React.SetStateAction<number>>;
  onClose: () => void;
};

const ExperienceModal = ({
  experience,
  currentImage,
  setCurrentImage,
  onClose,
}: ExperienceModalProps) => {
  // kalau belum ada experience dipilih
  if (!experience) return null;

  const nextImage = () => {
    setCurrentImage((prev) =>
      prev === experience.images.length - 1 ? 0 : prev + 1,
    );
  };

  const prevImage = () => {
    setCurrentImage((prev) =>
      prev === 0 ? experience.images.length - 1 : prev - 1,
    );
  };

  const hasImages =
    Array.isArray(experience.images) &&
    experience.images.length > 0 &&
    experience.images[0] !== "/experiences/" &&
    !experience.images[0].endsWith("/");

  const imageSrc = hasImages
    ? experience.images[currentImage] || "/images/image.png"
    : "/images/image.png";

  return (
    <div className="fixed inset-0 z-[999] flex items-center justify-center bg-black/70 backdrop-blur-sm px-4">
      {/* MODAL CONTENT */}
      <div className="relative w-full max-w-4xl rounded-3xl bg-white dark:bg-slate-900 border border-violet-200/50 dark:border-violet-900/50 shadow-2xl overflow-hidden">
        {/* CLOSE BUTTON */}
        <button onClick={onClose} className="absolute top-5 right-5 z-20 text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white transition-colors cursor-pointer">
          <X className="w-6 h-6" />
        </button>

        <div className="grid lg:grid-cols-2">
          {/* LEFT SIDE - IMAGE */}
          <div className="relative h-[300px] lg:h-full bg-violet-100/50 dark:bg-slate-800">
            <Image
              src={imageSrc}
              alt={experience.title}
              fill
              className="object-cover"
            />

            {/* PREV / NEXT BUTTONS */}
            {hasImages && experience.images.length > 1 && (
              <>
                <button
                  onClick={prevImage}
                  className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 dark:bg-slate-800/80 p-2 rounded-full border border-violet-200 dark:border-violet-800 hover:scale-105 transition-all"
                >
                  <ChevronLeft className="w-5 h-5 text-gray-800 dark:text-gray-200" />
                </button>

                <button
                  onClick={nextImage}
                  className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 dark:bg-slate-800/80 p-2 rounded-full border border-violet-200 dark:border-violet-800 hover:scale-105 transition-all"
                >
                  <ChevronRight className="w-5 h-5 text-gray-800 dark:text-gray-200" />
                </button>
              </>
            )}
          </div>

          {/* RIGHT SIDE - CONTENT */}
          <div className="p-8 flex flex-col justify-center">
            <span className="w-fit px-3 py-1 rounded-full text-xs bg-slate-700 text-white dark:bg-violet-500/80 font-medium mb-4">
              {experience.period}
            </span>

            <h2 className="text-3xl font-bold mb-3 text-gray-900 dark:text-white">{experience.title}</h2>

            <p className="text-sm text-muted-foreground mb-4">
              {experience.organization}
            </p>

            <p className="leading-relaxed text-justify text-violet-950 dark:text-white">
              {experience.description}
            </p>

            {/* IMAGE INDICATOR
            <div className="flex gap-2 mt-6">
              {experience.images.map((_: any, index: number) => (
                <div
                  key={index}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    currentImage === index
                      ? "bg-black dark:bg-white"
                      : "bg-gray-300 dark:bg-gray-600"
                  }`}
                />
              ))}
            </div> */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExperienceModal;
