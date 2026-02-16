import { useEffect } from "react";
import { cn } from "../../utils/helper";

export default function Modal({
  open = false,
  onClose,
  title,
  children,
  className = "",
  overlayClassName = "",
}) {
  useEffect(() => {
    if (!open) {
      return undefined;
    }

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose?.();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  if (!open) {
    return null;
  }

  return (
    <div
      className={cn(
        "fixed inset-0 z-50 flex items-center justify-center bg-[#000000]/60 p-4 backdrop-blur-[1px]",
        overlayClassName,
      )}
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose?.();
        }
      }}
    >
      <div
        className={cn(
          "w-full max-w-2xl overflow-hidden rounded-2xl border border-[var(--panel-border,#222228)] bg-[var(--panel-bg,#18181C)] text-[var(--text-primary,#FFFFFF)] shadow-2xl",
          className,
        )}
        role="dialog"
        aria-modal="true"
        aria-label={title || "Dialog"}
      >
        {title ? (
          <div className="flex items-start justify-between gap-4 border-b border-[var(--panel-border,#222228)] px-6 py-5">
            <h2 className="text-xl font-semibold text-[var(--text-primary,#FFFFFF)]">
              {title}
            </h2>
            <button
              type="button"
              onClick={() => onClose?.()}
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md text-[var(--text-muted,#9E9E9E)] transition-colors hover:bg-[var(--panel-bg-soft,#222228)] hover:text-[var(--text-primary,#FFFFFF)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-accent,#FFFFFF)]"
              aria-label="Close dialog"
            >
              ×
            </button>
          </div>
        ) : null}
        <div className={cn("p-6", title ? "pt-5" : "")}>{children}</div>
      </div>
    </div>
  );
}
