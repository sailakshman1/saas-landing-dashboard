import { cn } from "../../utils/helper";

export default function EmptyState({
  title = "No data found",
  description,
  action,
  className = "",
}) {
  return (
    <section
      className={cn(
        "rounded-[10px] border border-dashed border-[var(--panel-border,#3B3B42)] bg-[var(--panel-bg,#18181C)] p-8 text-center",
        className,
      )}
      aria-live="polite"
    >
      <h2 className="text-xl font-semibold text-[var(--text-primary,#FFFFFF)]">
        {title}
      </h2>
      {description ? (
        <p className="mt-3 text-sm text-[var(--text-muted,#9E9E9E)]">
          {description}
        </p>
      ) : null}
      {action ? <div className="mt-5 flex justify-center">{action}</div> : null}
    </section>
  );
}
