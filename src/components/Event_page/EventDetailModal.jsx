// src/components/EventDetailModal.jsx
'use client';

import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  FiCheckCircle,
  FiAlertTriangle,
  FiGift,
  FiUser,
  FiPhone,
} from 'react-icons/fi';
import Grain from '@/components/Glass_effect/Grain';
import CursorGlow from '@/components/CursorGlow'; // ✨ imported cursor glow effect

export default function EventDetailsModal({ event, isOpen, onClose }) {
  const [name, setName] = useState('');
  const [collegeId, setCollegeId] = useState('');
  const [contact, setContact] = useState('');
  const [isRegistered, setIsRegistered] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [registrationMessage, setRegistrationMessage] = useState('');
  const Icon = event.icon;

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name || !collegeId || !contact) {
      setRegistrationMessage('⚠️ Please fill in all fields.');
      return;
    }

    setIsSubmitting(true);
    setRegistrationMessage('');

    const isAlreadyRegistered = collegeId === 'SVNIT2025' && event.id === 1;

    await new Promise((resolve) => setTimeout(resolve, 1500));

    if (isAlreadyRegistered) {
      setRegistrationMessage('⚠️ You are already registered for this event.');
      setIsRegistered(false);
    } else {
      setRegistrationMessage(
        '✅ Successfully Registered! Check your email for confirmation.'
      );
      setIsRegistered(true);
    }

    setIsSubmitting(false);
  };

  const resetForm = () => {
    setName('');
    setCollegeId('');
    setContact('');
    setIsRegistered(false);
    setRegistrationMessage('');
    setIsSubmitting(false);
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={resetForm}>
      <DialogContent
        className="relative overflow-hidden max-w-lg p-8 bg-black/50 backdrop-blur-xl 
                   border border-purple-500/30 shadow-2xl shadow-purple-900/50 
                   rounded-2xl text-white"
      >
        {/* ✨ Glowing cursor effect active only when modal is open */}
        {isOpen && <CursorGlow />}

        {/* 🎞 Grain texture background */}
        <div className="absolute inset-0 w-full h-full opacity-15 pointer-events-none z-0">
          <Grain />
        </div>

        {/* 🧱 Modal content */}
        <div className="relative z-10">
          <DialogHeader>
            <div className="flex items-center space-x-3 mb-2">
              <Icon className="w-8 h-8 text-pink-400" />
              <DialogTitle className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-400">
                {event.title}
              </DialogTitle>
            </div>
            <DialogDescription className="text-white/70">
              {event.brief}
            </DialogDescription>
          </DialogHeader>

          <div className="mt-4 space-y-4">
            <p className="text-white/90">{event.description}</p>

            <div className="flex items-center text-sm font-semibold text-yellow-300">
              <FiGift className="w-4 h-4 mr-2" />
              <p>Prize: {event.prize}</p>
            </div>

            <div className="space-y-1 pt-2 border-t border-white/10">
              <h4 className="text-lg font-bold text-purple-300">Coordinators</h4>
              <div className="text-sm text-white/80 flex items-center">
                <FiUser className="w-4 h-4 mr-2 text-pink-400" />
                <span>{event.coordinator}</span>
              </div>
              <div className="text-sm text-white/80 flex items-center">
                <FiPhone className="w-4 h-4 mr-2 text-pink-400" />
                <span>{event.contact}</span>
              </div>
            </div>

            <div className="w-full h-px bg-white/10 my-4" />

            <h4 className="text-xl font-bold text-pink-400 mb-4">
              Register Now
            </h4>

            {registrationMessage && (
              <p
                className={`p-3 rounded-lg text-sm font-semibold ${
                  isRegistered
                    ? 'bg-green-600/20 text-green-400 border border-green-400'
                    : 'bg-yellow-600/20 text-yellow-400 border border-yellow-400'
                } flex items-center`}
              >
                {registrationMessage.startsWith('✅') ? (
                  <FiCheckCircle className="mr-2" />
                ) : (
                  <FiAlertTriangle className="mr-2" />
                )}
                {registrationMessage.substring(2).trim()}
              </p>
            )}

            {!isRegistered && (
              <form onSubmit={handleSubmit} className="space-y-4">
                <Input
                  placeholder="Full Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="bg-white/10 border-white/20 text-white placeholder:text-white/50 focus:border-pink-500"
                />
                <Input
                  placeholder="College ID / Enrollment No."
                  value={collegeId}
                  onChange={(e) => setCollegeId(e.target.value)}
                  className="bg-white/10 border-white/20 text-white placeholder:text-white/50 focus:border-pink-500"
                />
                <Input
                  placeholder="Contact Number (e.g. 9876543210)"
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  className="bg-white/10 border-white/20 text-white placeholder:text-white/50 focus:border-pink-500"
                />

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-gradient-to-r from-purple-500 via-yellow-400 to-pink-500 
                             hover:from-purple-600 hover:to-pink-600 text-gray-900 font-black 
                             transition-all duration-300 shadow-lg shadow-purple-500/30"
                >
                  {isSubmitting ? 'Registering...' : 'Register Now'}
                </Button>
              </form>
            )}

            {isRegistered && (
              <Button
                onClick={resetForm}
                className="w-full bg-white/10 text-white hover:bg-white/20"
              >
                Close
              </Button>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
