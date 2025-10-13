import React from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { NeoButton } from "./neo-button";

const NeoCard = React.forwardRef(({ 
  className,
  title,
  subtitle,
  description,
  imgSrc,
  imgAlt,
  buttonText,
  buttonVariant = "default",
  buttonSize = "default",
  href,
  onClick,
  showCorner = true,
  cornerColor = "#ffd54f",
  as = "div",
  ...props 
}, ref) => {
  const Component = as;
  const isLink = href && !onClick;
  
  const cardContent = (
    <div className={cn(
      "relative overflow-hidden rounded-2xl bg-white p-6 border-3 border-black shadow-[6px_6px_0px_#000] hover:translate-y-[-10px] hover:shadow-[10px_10px_0px_#000] transition-all duration-[250ms] ease-[cubic-bezier(0.2,0.9,0.2,1)]",
      className
    )}>
      {/* Title + Subtitle */}
      {(title || subtitle) && (
        <div className="mb-4">
          {title && (
            <h3 className="text-2xl font-extrabold tracking-tight mb-1 text-[#0f172a]">
              {title}
            </h3>
          )}
          {subtitle && (
            <p className="text-base font-semibold opacity-90 uppercase text-[#334155] tracking-[0.05em]">
              {subtitle}
            </p>
          )}
        </div>
      )}

      {/* Image Section */}
      {imgSrc && (
        <div className="mb-5 rounded-xl overflow-hidden relative aspect-[4/3] mx-auto shadow-[5px_5px_0px_#000] border-3 border-black bg-white">
          <div className="relative w-full h-full transition-transform duration-300 ease-out hover:scale-110">
            <Image
              src={imgSrc}
              alt={imgAlt || title || "Card image"}
              fill
              sizes="(max-width: 768px) 100vw, 400px"
              className="object-cover object-center"
            />
          </div>
        </div>
      )}

      {/* Description + Button */}
      <div className="flex flex-col items-center">
        {description && (
          <p className="text-sm leading-[1.6] mb-5 max-w-xs mx-auto text-[#334155]">
            {description}
          </p>
        )}

        {buttonText && (
          <NeoButton
            variant={buttonVariant}
            size={buttonSize}
            onClick={onClick}
            {...(isLink && { as: "a", href })}
          >
            {buttonText}
          </NeoButton>
        )}
      </div>

      {/* Decorative Corner */}
      {showCorner && (
        <div className="absolute -right-6 -top-6 w-16 h-16 rotate-12 pointer-events-none">
          <div 
            className="w-full h-full border-3 border-black rotate-[8deg] shadow-[5px_5px_0_#000]"
            style={{ backgroundColor: cornerColor }}
          />
        </div>
      )}
    </div>
  );

  if (isLink && !buttonText) {
    return (
      <a href={href} className="block max-w-sm sm:max-w-md text-center" ref={ref} {...props}>
        {cardContent}
      </a>
    );
  }

  return (
    <Component 
      className="block max-w-sm sm:max-w-md text-center" 
      ref={ref} 
      {...props}
      {...(onClick && { onClick })}
    >
      {cardContent}
    </Component>
  );
});

NeoCard.displayName = "NeoCard";

export { NeoCard };