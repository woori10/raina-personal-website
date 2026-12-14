import { Heart } from "lucide-react";

const Footer = () => {
  return (
    <div className="border-t bg-blue-200/50 dark:bg-slate-900 border-blue-300/60 dark:border-blue-900/50 py-12">
      <div className="w-[80%] mx-auto">
        <p className="text-sm text-muted-foreground flex items-center gap-1">
          Made with{" "}
          <Heart className="w-4 h-4 text-destructive fill-destructive" />
          by Raina Disa Wibowo
        </p>
        <div className="mt-8 pt-8 border-t border-blue-300/40 dark:border-blue-900/40 text-center">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} All rigth reserved.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Footer;
