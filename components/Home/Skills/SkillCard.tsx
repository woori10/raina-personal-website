import { LucideIcon } from "lucide-react";

type Props = {
  name: string;
  icon: LucideIcon;
};

const SkillCard = ({ icon: Icon, name }: Props) => {
  return (
    <div className="group relative bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-md rounded-xl p-4 flex flex-col items-center gap-3 cursor-pointer hover:scale-105 transition-all duration-300">
      <div className="w-12 h-12 rounded-lg bg-zinc-900 dark:bg-zinc-800 border border-zinc-800 dark:border-zinc-700 flex items-center justify-center group-hover:bg-zinc-800 dark:group-hover:bg-zinc-700 transition-all duration-300">
        <Icon className="w-6 h-6 text-white dark:text-zinc-100" />
      </div>
      <span className="text-sm font-medium text-foreground">{name}</span>
    </div>
  );
};

export default SkillCard;
