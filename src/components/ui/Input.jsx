import { cn } from "../../utils/helper";

const baseInputClasses =
  "w-full rounded-[5px] border border-[var(--input-border,#222228)] bg-[var(--input-bg,#18181C)] px-7 py-3 text-sm font-normal leading-[1.43] text-[var(--text-primary,#FFFFFF)] placeholder:text-[var(--text-muted,#9E9E9E)] focus:border-[var(--input-focus,#404047)] focus:outline-none focus:ring-2 focus:ring-[var(--input-focus,#404047)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-accent,#FFFFFF)]";

export default function Input({
  as = "input",
  className = "",
  rows = 5,
  ...props
}) {
  if (as === "textarea") {
    return (
      <textarea
        rows={rows}
        className={cn(baseInputClasses, "resize-y", className)}
        {...props}
      />
    );
  }

  return <input className={cn(baseInputClasses, className)} {...props} />;
}
