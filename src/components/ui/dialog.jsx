// // src/components/ui/dialog.jsx
// "use client"

// import * as React from "react"
// import * as DialogPrimitive from "@radix-ui/react-dialog"
// import { X } from "lucide-react" // Using lucide-react to match the other components

// // A simple helper function for classnames
// const cn = (...inputs) => {
//   return inputs.filter(Boolean).join(' ');
// }

// const Dialog = DialogPrimitive.Root

// const DialogTrigger = DialogPrimitive.Trigger

// const DialogPortal = DialogPrimitive.Portal

// const DialogClose = DialogPrimitive.Close

// const DialogOverlay = React.forwardRef(({ className, ...props }, ref) => (
//   <DialogPrimitive.Overlay
//     ref={ref}
//     className={cn(
//       "fixed inset-0 z-50 bg-black/80 backdrop-blur-sm", // Your theme's backdrop
//       "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0",
//       className
//     )}
//     {...props}
//   />
// ))
// DialogOverlay.displayName = DialogPrimitive.Overlay.displayName

// const DialogContent = React.forwardRef(({ className, children, ...props }, ref) => (
//   <DialogPortal>
//     <DialogOverlay />
//     <DialogPrimitive.Content
//       ref={ref}
//       className={cn(
//         // Your theme's styles:
//         "bg-black/90 text-white border-white/20 rounded-xl shadow-2xl backdrop-blur-lg",
        
//         // Standard ShadCN positioning & animation:
//         "fixed left-[50%] top-[50%] z-50 grid w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 p-0", // p-0 so modal can be flush
//         "duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-[48%] data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-[48%]",
//         className
//       )}
//       {...props}
//     >
//       {children}
//       <DialogPrimitive.Close 
//         // Your theme's close button style:
//         className="absolute top-4 right-4 text-white/70 hover:text-white transition-colors rounded-sm opacity-70 hover:opacity-100"
//       >
//         <X className="w-6 h-6" />
//         <span className="sr-only">Close</span>
//       </DialogPrimitive.Close>
//     </DialogPrimitive.Content>
//   </DialogPortal>
// ))
// DialogContent.displayName = DialogPrimitive.Content.displayName

// const DialogHeader = ({
//   className,
//   ...props
// }) => (
//   <div
//     // My EventModal uses this for the image header, so padding is inside the modal
//     className={cn("flex flex-col space-y-1.5", className)}
//     {...props}
//   />
// )
// DialogHeader.displayName = "DialogHeader"

// const DialogFooter = ({
//   className,
//   ...props
// }) => (
//   <div
//     className={cn(
//       "flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2 p-6 border-t border-white/10", // Added theme
//       className
//     )}
//     {...props}
//   />
// )
// DialogFooter.displayName = "DialogFooter"

// const DialogTitle = React.forwardRef(({ className, ...props }, ref) => (
//   <DialogPrimitive.Title
//     ref={ref}
//     className={cn(
//       "text-2xl font-semibold leading-none tracking-tight",
//       className
//     )}
//     {...props}
//   />
// ))
// DialogTitle.displayName = DialogPrimitive.Title.displayName

// const DialogDescription = React.forwardRef(({ className, ...props }, ref) => (
//   <DialogPrimitive.Description
//     ref={ref}
//     // Your old file had 'text-muted-foreground', using text-gray-300 for your theme
//     className={cn("text-sm text-gray-300", className)}
//     {...props}
//   />
// ))
// DialogDescription.displayName = DialogPrimitive.Description.displayName

// export {
//   Dialog,
//   DialogTrigger,
//   DialogPortal,
//   DialogClose,
//   DialogOverlay,
//   DialogContent,
//   DialogHeader,
//   DialogFooter,
//   DialogTitle,
//   DialogDescription,
// }


// src/components/ui/Dialog.jsx
import React, { createContext, useContext, useState } from 'react';
import { FiX } from 'react-icons/fi';

// 1. Context for Modal State
const DialogContext = createContext();

// 2. Main Dialog Component
export const Dialog = ({ open, onOpenChange, children }) => {
  return (
    <DialogContext.Provider value={{ open, onOpenChange }}>
      {children}
    </DialogContext.Provider>
  );
};

// 3. Dialog Content (The actual modal window)
export const DialogContent = React.forwardRef(({ className, children, ...props }, ref) => {
  const { open, onOpenChange } = useContext(DialogContext);

  if (!open) return null;

  // The backdrop and the modal window structure
  return (
    <div 
      className="fixed inset-0 z-50 overflow-hidden flex items-center justify-center bg-black/80 backdrop-blur-sm transition-opacity duration-300"
      // Added a simple fade-in effect via opacity
      style={{ opacity: open ? 1 : 0 }}
      onClick={() => onOpenChange(false)} // Close when clicking backdrop
    >
      <div 
        ref={ref}
        className={`relative max-w-lg w-full m-4 bg-black/90 text-white border-white/20 p-8 rounded-xl shadow-2xl backdrop-blur-lg transform transition-all duration-300 scale-100 ${className}`}
        onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside
        {...props}
      >
        {children}
        <button
          onClick={() => onOpenChange(false)}
          className="absolute top-4 right-4 text-white/70 hover:text-white transition-colors"
          aria-label="Close"
        >
          <FiX className="w-6 h-6" />
        </button>
      </div>
    </div>
  );
});
DialogContent.displayName = "DialogContent";

// 4. Dialog Header
export const DialogHeader = ({ className, children, ...props }) => (
  <div
    className={`flex flex-col space-y-1.5 text-center sm:text-left ${className}`}
    {...props}
  >
    {children}
  </div>
);
DialogHeader.displayName = "DialogHeader";

// 5. Dialog Title
export const DialogTitle = React.forwardRef(({ className, children, ...props }, ref) => (
  <h2
    ref={ref}
    className={`text-2xl font-semibold leading-none tracking-tight ${className}`}
    {...props}
  >
    {children}
  </h2>
));
DialogTitle.displayName = "DialogTitle";

// 6. Dialog Description
export const DialogDescription = React.forwardRef(({ className, children, ...props }, ref) => (
  <p
    ref={ref}
    className={`text-sm text-muted-foreground ${className}`}
    {...props}
  >
    {children}
  </p>
));
DialogDescription.displayName = "DialogDescription";

// Export the necessary components
// Note: You might need to adjust the path for the Input component if it's not present.
// I will assume you have a basic Input component at components/ui/Input.jsx
// For now, let's keep the imports in EventDetailsModal.jsx consistent.
