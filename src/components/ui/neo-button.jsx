import React from "react";
import { cn } from "@/lib/utils";

const NeoButton = React.forwardRef(({ 
  className, 
  children, 
  variant = "default",
  size = "default",
  ...props 
}, ref) => {
  const baseClasses = "font-bold rounded-lg transition-transform duration-200 border-3 border-black active:translate-y-[2px] active:shadow-[2px_2px_0_#000]";
  
  const variants = {
    default: "bg-[#ffd54f] text-[#0f172a] shadow-[4px_4px_0_#000] hover:translate-y-[-3px] hover:shadow-[6px_6px_0_#000] hover:brightness-105",
    primary: "bg-gradient-to-r from-blue-400 via-blue-500 to-blue-600 text-white shadow-[4px_4px_0_#000] hover:translate-y-[-3px] hover:shadow-[6px_6px_0_#000] hover:brightness-105",
    secondary: "bg-gradient-to-r from-purple-400 via-purple-500 to-purple-600 text-white shadow-[4px_4px_0_#000] hover:translate-y-[-3px] hover:shadow-[6px_6px_0_#000] hover:brightness-105",
    danger: "bg-gradient-to-r from-red-400 via-red-500 to-red-600 text-white shadow-[4px_4px_0_#000] hover:translate-y-[-3px] hover:shadow-[6px_6px_0_#000] hover:brightness-105",
    outline: "bg-white text-[#0f172a] border-3 border-black shadow-[4px_4px_0_#000] hover:translate-y-[-3px] hover:shadow-[6px_6px_0_#000] hover:bg-gray-50"
  };

  const sizes = {
    sm: "text-xs px-3 py-1",
    default: "text-sm px-6 py-2", 
    lg: "text-base px-8 py-3",
    xl: "text-lg px-10 py-4"
  };

  return (
    <button
      className={cn(
        baseClasses,
        variants[variant],
        sizes[size],
        className
      )}
      ref={ref}
      {...props}
    >
      {children}
    </button>
  );
});

NeoButton.displayName = "NeoButton";

export { NeoButton };