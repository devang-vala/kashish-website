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