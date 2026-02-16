import { createElement } from "react";
import { cn } from "../../utils/helper";

export default function Card({
  as: Component = "article",
  className = "",
  children,
  ...props
}) {
  return createElement(
    Component,
    {
      className: cn(
        "rounded-[10px] bg-[var(--panel-bg,#18181C)] text-[var(--text-primary,#FFFFFF)] focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[var(--focus-accent,#FFFFFF)]",
        className,
      ),
      ...props,
    },
    children,
  );
}
