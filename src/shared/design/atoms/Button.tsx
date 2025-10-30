import { cn } from "../../ui-utils/cn";
import { Loader } from "./Loader";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  isLoading?: boolean;
}

export const Button = ({
  isLoading,
  children,
  className,
  ...rest
}: ButtonProps) => {
  return (
    <button
      className={cn(
        `px-3 py-1.5 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors text-sm font-medium text-slate-700 flex items-center gap-2`,
        className
      )}
      {...rest}
    >
      {isLoading ? <Loader /> : children}
    </button>
  );
};
