type Props = {
  title_1: string;
  title_2: string;
  description: string;
};

const SectionHeading = ({ title_1, title_2, description }: Props) => {
  return (
    <div className="text-center mb-14">
      <h2 className="text-violet-950 dark:text-white text-3xl md:text-4xl font-bold mb-4">
        {title_1} {title_2}
      </h2>
      <p className="text-violet-950 dark:text-gray-100 max-w-2xl mx-auto">
        {description}
      </p>
    </div>
  );
};

export default SectionHeading;
