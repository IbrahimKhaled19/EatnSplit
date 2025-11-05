import React from "react";

export function Button({
  children,
  className = "button",
  bgColor,
  size,
  textColor,
  action,
}) {
  return (
    <button
      onClick={action}
      className={className}
      style={{ backgroundColor: bgColor, width: size, color: textColor }}
    >
      {children}
    </button>
  );
}
