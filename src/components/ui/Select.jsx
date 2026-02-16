import { cn } from "../../utils/helper";

const baseSelectClasses =
  "w-full rounded-[5px] border border-[var(--input-border,#222228)] bg-[var(--input-bg,#18181C)] px-7 py-3 text-sm font-normal leading-[1.43] text-[var(--text-primary,#FFFFFF)] focus:border-[var(--input-focus,#404047)] focus:outline-none focus:ring-2 focus:ring-[var(--input-focus,#404047)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-accent,#FFFFFF)]";

export default function Select({ options = [], className = "", ...props }) {
  return (
    <select className={cn(baseSelectClasses, className)} {...props}>
      {options.map((option) => {
        if (typeof option === "string") {
          return (
            <option key={option} value={option}>
              {option}
            </option>
          );
        }

        return (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        );
      })}
    </select>
  );
}
