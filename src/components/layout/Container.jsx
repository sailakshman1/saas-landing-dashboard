import { createElement } from "react";
import { cn } from "../../utils/helper";

export default function Container({
  as: Component = "div",
  className = "",
  children,
  ...props
}) {
  return createElement(
    Component,
    {
      className: cn("max-w-7xl mx-auto px-6 w-full", className),
      ...props,
    },
    children,
  );
}
