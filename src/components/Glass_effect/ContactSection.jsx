"use client";
import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

// --- SVG Icons (replaces react-icons) ---
const FiSend = ({ className }) => (
  <svg className={className} stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
    <line x1="22" y1="2" x2="11" y2="13"></line>
    <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
  </svg>
);

const MdOutlineEmail = ({ className }) => (
  <svg className={className} stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
    <path fill="none" d="M0 0h24v24H0V0z"></path>
    <path d="M22 6c0-1.1-.9-2-2-2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6zm-2 0l-8 5-8-5h16zm0 12H4V8l8 5 8-5v10z"></path>
  </svg>
);

const BsGithub = ({ className }) => (
    <svg className={className} stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 16 16" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
        <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.012 8.012 0 0 0 16 8c0-4.42-3.58-8-8-8z"></path>
    </svg>
);

const BsInstagram = ({ className }) => (
    <svg className={className} stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 16 16" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
        <path d="M8 0C5.829 0 5.556.01 4.703.048 3.85.088 3.269.222 2.76.42a3.917 3.917 0 0 0-1.417.923A3.927 3.927 0 0 0 .42 2.76C.222 3.268.087 3.85.048 4.7.01 5.555 0 5.827 0 8.001c0 2.172.01 2.444.048 3.297.04.852.174 1.433.372 1.942.205.526.478.972.923 1.417.444.445.89.719 1.416.923.51.198 1.09.333 1.942.372C5.555 15.99 5.827 16 8 16s2.444-.01 3.298-.048c.851-.04 1.434-.174 1.943-.372a3.916 3.916 0 0 0 1.416-.923c.445-.445.718-.891.923-1.417.197-.509.332-1.09.372-1.942C15.99 10.445 16 10.173 16 8s-.01-2.445-.048-3.299c-.04-.851-.175-1.433-.372-1.941a3.926 3.926 0 0 0-.923-1.417A3.911 3.911 0 0 0 13.24.42c-.51-.198-1.092-.333-1.943-.372C10.443.01 10.172 0 7.998 0h.003zm-.717 1.442h.718c2.136 0 2.389.007 3.232.046.78.035 1.204.166 1.486.275.373.145.64.319.92.599.28.28.453.546.598.92.11.282.24.705.275 1.485.039.843.047 1.096.047 3.231s-.008 2.389-.047 3.232c-.035.78-.166 1.203-.275 1.485a2.47 2.47 0 0 1-.599.919c-.28.28-.546.453-.92.598-.28.11-.704.24-1.485.276-.843.038-1.096.047-3.232.047s-2.39-.009-3.233-.047c-.78-.036-1.203-.166-1.485-.276a2.478 2.478 0 0 1-.92-.598 2.48 2.48 0 0 1-.6-.92c-.109-.281-.24-.705-.275-1.485-.038-.843-.046-1.096-.046-3.231 0-2.136.008-2.388.046-3.231.036-.78.166-1.204.275-1.486.145-.373.319-.64.599-.92.28-.28.546-.453.92-.598.282-.11.705-.24 1.485-.276.738-.034 1.024-.044 2.515-.045v.002zm4.988 1.884a1.154 1.154 0 1 0 0 2.308 1.154 1.154 0 0 0 0-2.308zM8 4.002c-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4-1.79-4-4-4zm0 6.533c-1.4 0-2.533-1.133-2.533-2.533S6.6 5.467 8 5.467s2.533 1.133 2.533 2.533S9.4 10.533 8 10.533z"></path>
    </svg>
);

const BsLinkedin = ({ className }) => (
    <svg className={className} stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 16 16" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
        <path d="M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854V1.146zm4.943 12.248V6.169H2.542v7.225h2.401zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248-.822 0-1.359.54-1.359 1.248 0 .694.521 1.248 1.327 1.248h.016zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016a5.54 5.54 0 0 1 .016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225h2.4z"></path>
    </svg>
);

const BsTwitter = ({ className }) => (
    <svg className={className} stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 16 16" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
        <path d="M5.026 15c6.038 0 9.341-5.003 9.341-9.334 0-.14 0-.282-.006-.422A6.685 6.685 0 0 0 16 3.542a6.658 6.658 0 0 1-1.889.518 3.301 3.301 0 0 0 1.447-1.817 6.533 6.533 0 0 1-2.087.793A3.286 3.286 0 0 0 7.875 6.03a9.325 9.325 0 0 1-6.767-3.429 3.289 3.289 0 0 0 1.018 4.382A3.323 3.323 0 0 1 .64 6.575v.045a3.288 3.288 0 0 0 2.632 3.218 3.203 3.203 0 0 1-.865.115 3.23 3.23 0 0 1-.614-.057 3.283 3.283 0 0 0 3.067 2.277A6.588 6.588 0 0 1 .78 13.58a6.32 6.32 0 0 1-.78-.045A9.344 9.344 0 0 0 5.026 15z"></path>
    </svg>
);

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [notification, setNotification] = useState(null); // Self-contained notification state

  // Effect to clear notification after a timeout
  useEffect(() => {
    if (notification) {
      const timer = setTimeout(() => {
        setNotification(null);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [notification]);

  const showToast = (message, type) => {
    setNotification({ message, type });
  };
  
  const validateForm = () => {
    const newErrors = {};

    if (!formData.name) {
      newErrors.name = "Name is required";
    } else if (formData.name.length < 2) {
      newErrors.name = "Name must be at least 2 characters";
    } else if (formData.name.length > 100) {
      newErrors.name = "Name cannot exceed 100 characters";
    }

    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      newErrors.email = "Please provide a valid email address";
    }

    if (!formData.subject) {
      newErrors.subject = "Subject is required";
    } else if (formData.subject.length < 10) {
      newErrors.subject = "Subject must be at least 10 characters";
    } else if (formData.subject.length > 200) {
      newErrors.subject = "Subject cannot exceed 200 characters";
    }

    if (!formData.message) {
      newErrors.message = "Message is required";
    } else if (formData.message.length < 10) {
      newErrors.message = "Message must be at least 10 characters";
    } else if (formData.message.length > 1000) {
      newErrors.message = "Message cannot exceed 1000 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        showToast("Your message has been sent successfully! I'll get back to you soon.", "success");
        setFormData({ name: "", email: "", subject: "", message: "" });
      } else {
        showToast("There was an error sending your message. Please try again later.", "error");
      }
    } catch (error) {
      console.error("Error submitting contact form:", error);
      showToast("There was an error sending your message. Please try again later.", "error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="relative w-full bg-black py-12 md:py-16 lg:py-20 font-sans">
      {/* --- Notification Toast --- */}
      {notification && (
        <div 
          className={`fixed bottom-5 right-5 p-4 rounded-lg text-white max-w-sm z-50
            ${notification.type === 'success' ? 'bg-green-600' : 'bg-red-600'}`
          }
        >
          {notification.message}
        </div>
      )}

      <div className="max-w-[90%] md:max-w-[85%] lg:max-w-[80%] mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-8 md:mb-12 lg:mb-16"
        >
          <h2 className="text-sm uppercase tracking-widest text-gray-400 mb-2">
            Let&apos;s Build Something Amazing Together
          </h2>
          <motion.h2
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Get In <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-500">Touch</span>
          </motion.h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-10 lg:gap-12">
          <motion.div
            className="lg:col-span-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div className="h-full flex flex-col justify-between bg-[rgba(255,255,255,0.03)] rounded-[20px] p-6 md:p-8">
              <div>
                <h3 className="text-white text-xl md:text-2xl lg:text-3xl font-semibold mb-4 md:mb-6">Contact Information</h3>
                <p className="text-[#95979D] mb-6 md:mb-8 text-[15px] md:text-[16px]">
                  Feel free to reach out through the form or connect with me directly through my social media profiles.
                </p>
                <div className="flex items-center mb-6 md:mb-8">
                  <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-[rgba(255,255,255,0.05)] flex items-center justify-center mr-4">
                    <MdOutlineEmail className="text-white text-lg md:text-xl" />
                  </div>
                  <div>
                    <p className="text-[#95979D] text-sm">Email</p>
                    <a href="mailto:devangvala07@gmail.com" className="text-white hover:text-gray-300 transition-colors text-[14px] md:text-[16px]">
                      devangvala07@gmail.com
                    </a>
                  </div>
                </div>
              </div>

              <div className="mt-6 lg:mt-0">
                <h4 className="text-white text-lg md:text-xl font-semibold mb-4">Connect With Me</h4>
                <div className="flex space-x-3 md:space-x-4">
                  <motion.a href="https://github.com/devang-vala" target="_blank" rel="noopener noreferrer" className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-[rgba(255,255,255,0.05)] flex items-center justify-center hover:bg-[rgba(255,255,255,0.1)] transition-colors" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <BsGithub className="text-white text-lg md:text-xl" />
                  </motion.a>
                  <motion.a href="https://linkedin.com/in/devang-vala" target="_blank" rel="noopener noreferrer" className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-[rgba(255,255,255,0.05)] flex items-center justify-center hover:bg-[rgba(255,255,255,0.1)] transition-colors" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <BsLinkedin className="text-white text-lg md:text-xl" />
                  </motion.a>
                  <motion.a href="https://www.instagram.com/devang_vala07" target="_blank" rel="noopener noreferrer" className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-[rgba(255,255,255,0.05)] flex items-center justify-center hover:bg-[rgba(255,255,255,0.1)] transition-colors" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <BsInstagram className="text-white text-lg md:text-xl" />
                  </motion.a>
                  <motion.a href="https://x.com/DevangVala007" target="_blank" rel="noopener noreferrer" className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-[rgba(255,255,255,0.05)] flex items-center justify-center hover:bg-[rgba(255,255,255,0.1)] transition-colors" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <BsTwitter className="text-white text-lg md:text-xl" />
                  </motion.a>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="lg:col-span-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <form 
              onSubmit={handleSubmit}
              className="bg-[rgba(255,255,255,0.03)] rounded-[20px] p-6 md:p-8 space-y-4 md:space-y-6"
              noValidate
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
                {/* FormInput for Name */}
                <div className="relative">
                  <label htmlFor="name" className="block text-sm font-medium text-[#95979D] mb-2">Name <span className="text-red-500">*</span></label>
                  <input id="name" name="name" type="text" value={formData.name} onChange={handleChange} required className="w-full bg-[rgba(255,255,255,0.05)] text-white border border-transparent rounded-lg py-2.5 px-4 focus:outline-none focus:ring-2 focus:ring-gray-500 transition-all" />
                  {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                </div>
                {/* FormInput for Email */}
                <div className="relative">
                  <label htmlFor="email" className="block text-sm font-medium text-[#95979D] mb-2">Email <span className="text-red-500">*</span></label>
                  <input id="email" name="email" type="email" value={formData.email} onChange={handleChange} required className="w-full bg-[rgba(255,255,255,0.05)] text-white border border-transparent rounded-lg py-2.5 px-4 focus:outline-none focus:ring-2 focus:ring-gray-500 transition-all" />
                  {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                </div>
              </div>

              {/* FormInput for Subject */}
              <div className="relative">
                <label htmlFor="subject" className="block text-sm font-medium text-[#95979D] mb-2">Subject <span className="text-red-500">*</span></label>
                <input id="subject" name="subject" type="text" value={formData.subject} onChange={handleChange} required className="w-full bg-[rgba(255,255,255,0.05)] text-white border border-transparent rounded-lg py-2.5 px-4 focus:outline-none focus:ring-2 focus:ring-gray-500 transition-all" />
                {errors.subject && <p className="text-red-500 text-xs mt-1">{errors.subject}</p>}
              </div>
              
              {/* FormTextarea for Message */}
              <div className="relative">
                <label htmlFor="message" className="block text-sm font-medium text-[#95979D] mb-2">Message <span className="text-red-500">*</span></label>
                <textarea id="message" name="message" value={formData.message} onChange={handleChange} required rows="5" className="w-full bg-[rgba(255,255,255,0.05)] text-white border border-transparent rounded-lg py-2.5 px-4 focus:outline-none focus:ring-2 focus:ring-gray-500 transition-all resize-none" />
                {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message}</p>}
              </div>
              
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="flex justify-end mt-6 md:mt-8"
              >
                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  className={`flex items-center justify-center space-x-2 py-2.5 md:py-3 px-6 md:px-8 rounded-full bg-white text-black font-medium text-[15px] md:text-[16px] transition-all duration-300 hover:bg-opacity-90 ${isSubmitting ? 'opacity-70 cursor-not-allowed' : ''}`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <span>Send Message</span>
                  <FiSend className={`text-lg transition-transform duration-300 ${isSubmitting ? 'animate-pulse' : ''}`} />
                </motion.button>
              </motion.div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;

