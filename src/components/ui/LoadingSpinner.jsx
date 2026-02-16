import { cn } from "../../utils/helper";

export default function LoadingSpinner({ className = "", label = "Loading" }) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-3 text-[var(--text-muted,#9E9E9E)]",
        className,
      )}
      role="status"
      aria-live="polite"
    >
      <span
        className="h-5 w-5 animate-spin rounded-full border-2 border-[var(--panel-border,#3B3B42)] border-t-[var(--text-primary,#FFFFFF)]"
        aria-hidden
      />
      <span className="text-sm">{label}</span>
    </div>
  );
}
