import type { ComponentProps } from "react";

// Shared UI knows nothing about teams or players
function Button(props: ComponentProps<"button">) {
  return <button type="button" {...props} />;
}

export default Button;
