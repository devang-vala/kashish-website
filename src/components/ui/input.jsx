// src/components/ui/Input.jsx
import * as React from "react"

const Input = React.forwardRef(({ className, type, ...props }, ref) => {
  return (
    <input
      type={type}
      ref={ref}
      // Tailwind classes for the dark, futuristic theme
      className={`
        flex h-12 w-full rounded-lg 
        bg-white/5 backdrop-blur-sm 
        border border-white/20 
        px-4 py-2 
        text-base text-white 
        placeholder:text-white/60 
        transition-all duration-300
        focus-visible:outline-none 
        focus-visible:border-pink-500 
        focus-visible:ring-2 
        focus-visible:ring-pink-500/50 
        disabled:cursor-not-allowed disabled:opacity-50
        ${className}
      `}
      {...props}
    />
  )
})
Input.displayName = "Input"

export { Input }