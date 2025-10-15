"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";

const FormTextarea = ({ 
  label, 
  error, 
  name,
  required,
  ...props 
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const [hasValue, setHasValue] = useState(false);
  
  return (
    <div className="relative mb-5 md:mb-6">
      <motion.div 
        className="relative"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.2 }}
      >
        <textarea
          id={name}
          name={name}
          rows={4}
          className={`
            w-full bg-transparent border-b-2 px-2 py-2.5 md:py-3 text-[14px] md:text-[16px] text-white 
            outline-none transition-all duration-300 resize-none
            ${isFocused || hasValue ? "border-white" : "border-gray-600"}
            ${error ? "border-red-500" : ""}
          `}
          onFocus={() => setIsFocused(true)}
          onBlur={(e) => {
            setIsFocused(false);
            setHasValue(e.target.value !== "");
          }}
          onChange={(e) => setHasValue(e.target.value !== "")}
          {...props}
        />
        <label 
          htmlFor={name}
          className={`
            absolute left-2 transition-all duration-300 pointer-events-none
            ${isFocused || hasValue 
              ? "text-[12px] top-[-5px] text-white" 
              : "text-[14px] md:text-[15px] top-[12px] md:top-[14px] text-gray-400"}
          `}
        >
          {label}{required && <span className="text-red-400 ml-1">*</span>}
        </label>
      </motion.div>
      
      {error && (
        <motion.p 
          className="text-red-500 text-[11px] md:text-[12px] mt-1 ml-2"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          transition={{ duration: 0.2 }}
        >
          {error}
        </motion.p>
      )}
    </div>
  );
};

export default FormTextarea;
