import { cn } from "../../utils/helper";

export default function ErrorState({
  title = "Something went wrong",
  description,
  action,
  className = "",
}) {
  return (
    <section
      className={cn(
        "rounded-[10px] border border-[#8B2D2D] bg-[var(--panel-bg,#18181C)] p-8 text-center",
        className,
      )}
      role="alert"
      aria-live="assertive"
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
