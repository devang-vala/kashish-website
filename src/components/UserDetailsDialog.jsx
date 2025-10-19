"use client";
import { useState } from 'react';
import { doc, updateDoc, setDoc } from 'firebase/firestore';
import { db } from '@/lib/firebaseClient';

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
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="w-full max-w-md bg-white/10 p-8 rounded-lg border border-white/20">
        <div className="text-center mb-6">
          <h1 className="text-2xl font-bold text-white mb-2">Complete Your Profile</h1>
          <p className="text-white/80 text-sm">
            Please provide the following mandatory details to continue
          </p>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-500/20 border border-red-500/50 rounded text-red-300 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-white/80 text-sm font-medium mb-2">
              Contact Number *
            </label>
            <input
              type="tel"
              placeholder="Enter your contact number"
              value={formData.contact}
              onChange={handleInputChange('contact')}
              disabled={loading}
              className="w-full p-3 bg-white/5 border border-white/20 rounded text-white placeholder:text-white/60 focus:outline-none focus:border-blue-500"
              maxLength={12}
            />
          </div>
          
          <div>
            <label className="block text-white/80 text-sm font-medium mb-2">
              Gender *
            </label>
            <select
              value={formData.gender}
              onChange={handleInputChange('gender')}
              disabled={loading}
              className="w-full p-3 bg-white/5 border border-white/20 rounded text-white focus:outline-none focus:border-blue-500"
            >
              <option value="" className="bg-gray-800">Select your gender</option>
              <option value="Male" className="bg-gray-800">Male</option>
              <option value="Female" className="bg-gray-800">Female</option>
              <option value="Others" className="bg-gray-800">Others</option>
            </select>
          </div>

          <div className="pt-2">
            <button
              type="submit"
              disabled={loading || !formData.contact || !formData.gender}
              className="w-full p-3 bg-blue-600 hover:bg-blue-700 text-white rounded font-medium disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Updating...' : 'Continue'}
            </button>
          </div>
        </form>

        <div className="mt-4 p-3 bg-green-500/20 border border-green-500/50 rounded">
          <p className="text-green-300 text-xs text-center">
            We will contact you for events or prize (if applicable) using this number.
          </p>
        </div>
      </div>
    </div>
  );
}
