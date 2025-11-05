"use client";
import { useState } from 'react';
import { doc, updateDoc, setDoc } from 'firebase/firestore';
import { db } from '@/lib/firebaseClient';
import MixedFontText from './ui/MixedFontText';

const CYBER_PINK = "#FF66CC";
const CYBER_YELLOW = "#fcc700";

export default function UserDetailsDialog({ user, isOpen, onComplete }) {
  const [formData, setFormData] = useState({
    contact: '',
    gender: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleInputChange = (field) => (e) => {
    setFormData(prev => ({ ...prev, [field]: e.target.value }));
    setError('');
  };

  const extractRollNumber = (email) => {
    if (!email) return null;
    const prefix = email.split('@')[0];
    return prefix.toUpperCase();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const { contact, gender } = formData;
    
    // Validation
    if (!contact || !gender) {
      setError('Please fill in all fields');
      return;
    }

    if (contact.length < 10) {
      setError('Please enter a valid contact number');
      return;
    }

    setLoading(true);
    setError('');

    try {
      // Update users collection
      const userRef = doc(db, 'users', user.uid);
      await updateDoc(userRef, {
        contact: contact,
        gender: gender,
        profileCompleted: true,
        updatedAt: Date.now()
      });

      // Extract roll number and update participants collection
      const rollNumber = extractRollNumber(user.email);
      if (rollNumber) {
        const participantRef = doc(db, 'participants', rollNumber);
        await setDoc(participantRef, {
          contact: contact,
          gender: gender,
          updatedAt: Date.now()
        }, { merge: true });
      }

      onComplete();
    } catch (err) {
      console.error('Error updating user details:', err);
      setError('Failed to update details. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center p-4 z-50 overflow-hidden bg-gradient-to-br from-[#0a0414] via-[#190a1e] to-[#280c30]">
      {/* Background */}
      <div className="absolute inset-0 bg-cover bg-center bg-no-repeat" style={{ backgroundImage: "url('https://res.cloudinary.com/dsh447lvk/image/upload/v1760972094/login-background_wnl8vp.jpg')" }}>
        <div className="absolute inset-0 bg-black/40"></div>
      </div>
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-yellow-400/10 rounded-full blur-3xl"></div>

      <div className="relative w-full max-w-md">
        {/* Main Card */}
        <div className="backdrop-blur-sm bg-black/60 border border-cyan-500/30 shadow-2xl shadow-cyan-500/20 p-6 sm:p-8 rounded-2xl relative">
          {/* Decorative corners */}
          <div className="absolute -top-2 -right-2 w-4 h-4 border-t-2 border-r-2 border-yellow-400"></div>
          <div className="absolute -bottom-2 -left-2 w-4 h-4 border-b-2 border-l-2 border-cyan-400"></div>

          {/* Header */}
          <div className="mb-8">
            <h1 
              className="text-3xl sm:text-4xl font-bold mb-2 tracking-wider uppercase"
              style={{ 
                fontFamily: 'var(--font-myfont)',
                color: CYBER_YELLOW
              }}
            >
              Complete Your Profile
            </h1>
            <div className="h-1 w-24 bg-yellow-400"></div>
            <p className="text-cyan-300 text-sm mt-3">
              Please provide the following mandatory details to continue
            </p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-6 p-3 bg-red-500/20 border border-red-400/50 rounded-lg text-red-200 text-sm">
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
                <span>{error}</span>
              </div>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Contact Number Input */}
            <div>
              <label 
                className="block text-cyan-300 text-sm font-semibold mb-2 uppercase tracking-wide"
                style={{ fontFamily: 'var(--font-myfont)' }}
              >
                Contact Number *
              </label>
              <div className="relative">
                <input
                  type="tel"
                  placeholder="Enter your contact number"
                  value={formData.contact}
                  onChange={handleInputChange('contact')}
                  disabled={loading}
                  className="w-full px-4 py-3 bg-slate-900/50 border border-cyan-500/20 hover:border-cyan-400 rounded-xl text-white placeholder:text-gray-400 focus:outline-none focus:border-cyan-400 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  maxLength={12}
                />
              </div>
              <p className="mt-1 text-xs text-gray-400">📞 Enter a valid 10+ digit number</p>
            </div>
            
            {/* Gender Select */}
            <div>
              <label 
                className="block text-cyan-300 text-sm font-semibold mb-2 uppercase tracking-wide"
                style={{ fontFamily: 'var(--font-myfont)' }}
              >
                Gender *
              </label>
              <div className="relative">
                <select
                  value={formData.gender}
                  onChange={handleInputChange('gender')}
                  disabled={loading}
                  className="w-full px-4 py-3 bg-slate-900/50 border border-cyan-500/20 hover:border-cyan-400 rounded-xl text-white focus:outline-none focus:border-cyan-400 transition-all disabled:opacity-50 disabled:cursor-not-allowed appearance-none cursor-pointer"
                >
                  <option value="" className="bg-slate-900">Select your gender</option>
                  <option value="Male" className="bg-slate-900">Male</option>
                  <option value="Female" className="bg-slate-900">Female</option>
                  <option value="Others" className="bg-slate-900">Others</option>
                </select>
                <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                  <svg className="w-5 h-5 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Divider */}
            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-cyan-500/30"></div>
              </div>
            </div>

            {/* Submit Button */}
            <div>
              <button
                type="submit"
                disabled={loading || !formData.contact || !formData.gender}
                className="relative w-full bg-yellow-400 text-black font-bold py-3 px-6 uppercase tracking-wider transition-all duration-300 hover:bg-yellow-300 hover:shadow-lg hover:shadow-yellow-400/50 disabled:opacity-50 disabled:cursor-not-allowed group overflow-hidden"
                style={{
                  clipPath: 'polygon(0 0, 100% 0, 100% calc(100% - 15px), calc(100% - 15px) 100%, 0 100%)',
                  fontFamily: 'var(--font-myfont)'
                }}
              >
                <span className="relative z-10 flex items-center justify-center gap-2">
                  {loading ? (
                    <>
                      <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      <MixedFontText text="Updating...."/>
                    </>
                  ) : (
                    <>
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                      </svg>
                      Continue
                    </>
                  )}
                </span>
                <div className="absolute inset-0 bg-yellow-300 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300"></div>
              </button>
            </div>
          </form>

          {/* Warning Note */}
          <p className="mt-6 text-center text-gray-400 text-m" style={{ fontFamily: 'var(--font-myfont)' }}>
            We will contact you for events or prize (if applicable) using this number
          </p>
        </div>
      </div>
    </div>
  );
}