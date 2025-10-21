'use client';

import React, { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import MixedFontText from '../ui/MixedFontText';

function RegisterTeamModal({ event, isOpen, onClose, onSuccess }) {
  const { user } = useAuth();
  const [teamName, setTeamName] = useState('');
  const [leader, setLeader] = useState({
    name: '',
    rollNumber: '',
    contact: ''
  });
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const maxMembers = event?.maxMembers || 1;
  const maxAdditionalMembers = maxMembers - 1;

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape' && isOpen && !loading) {
        handleClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, loading]);

  useEffect(() => {
    if (isOpen) {
      setTeamName('');
      setLeader({ name: '', rollNumber: '', contact: '' });
      setMembers([]);
      setError('');
      setSuccess('');
    }
  }, [isOpen]);

  const handleClose = () => {
    if (!loading) {
      onClose();
    }
  };

  const addMember = () => {
    if (members.length < maxAdditionalMembers) {
      setMembers([...members, { name: '', rollNumber: '' }]);
    }
  };

  const removeMember = (index) => {
    setMembers(members.filter((_, i) => i !== index));
  };

  const updateMember = (index, field, value) => {
    const updated = [...members];
    updated[index][field] = value;
    setMembers(updated);
  };

  const handleSubmit = async () => {
    setError('');
    setSuccess('');

    if (!teamName.trim()) {
      setError('Team name is required');
      return;
    }
    if (!leader.name.trim() || !leader.rollNumber.trim() || !leader.contact.trim()) {
      setError('All leader details are required');
      return;
    }

    for (let i = 0; i < members.length; i++) {
      if (!members[i].name.trim() || !members[i].rollNumber.trim()) {
        setError(`Member ${i + 1} details are incomplete`);
        return;
      }
    }

    if (!user) {
      setError('You must be logged in to register');
      return;
    }

    setLoading(true);

    try {
      const token = await user.getIdToken();
      const response = await fetch('/api/register-team', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          teamName: teamName.trim(),
          eventId: event.eventId || event.id,
          leader,
          members
        })
      });

      const data = await response.json();

      if (data.success) {
        setSuccess(data.message);
        setTimeout(() => {
          if (onSuccess) onSuccess();
          handleClose();
        }, 2000);
      } else {
        setError(data.message || 'Registration failed');
      }
    } catch (err) {
      console.error('Registration error:', err);
      setError('An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen || !event) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      onClick={handleClose}
    >
      <div 
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto overflow-x-hidden bg-gradient-to-br from-[#0a0414] via-[#190a1e] to-[#280c30] border border-cyan-500/30 rounded-2xl shadow-2xl shadow-cyan-500/20"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="absolute -top-2 -right-2 w-6 h-6 border-t-2 border-r-2 border-[#fcc700]"></div>
        <div className="absolute -bottom-2 -left-2 w-6 h-6 border-b-2 border-l-2 border-[#FF66CC]"></div>

        <button
          onClick={handleClose}
          disabled={loading}
          className="absolute top-4 right-4 z-10 w-10 h-10 flex items-center justify-center bg-black/50 border border-cyan-400/50 rounded-full hover:bg-cyan-400/20 hover:border-cyan-400 transition-all duration-300 group disabled:opacity-50 disabled:cursor-not-allowed"
          aria-label="Close modal"
        >
          <svg 
            className="w-6 h-6 text-cyan-400 group-hover:rotate-90 transition-transform duration-300" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="p-6 sm:p-8">
          <h2 
            className="text-3xl sm:text-4xl font-bold mb-2 text-center"
            style={{ 
              fontFamily: 'var(--font-myfont)',
              color: '#fcc700',
              textShadow: '0 0 20px rgba(252, 199, 0, 0.5)'
            }}
          >
            <MixedFontText text="TEAM REGISTRATION" />
          </h2>

          <p className="text-center text-cyan-400 mb-6" style={{ fontFamily: 'var(--font-myfont)' }}>
            <MixedFontText text={event.eventName} />
          </p>

          {success && (
            <div className="mb-4 p-4 bg-green-500/20 border border-green-500/50 rounded-lg">
              <p className="text-green-400 text-center">{success}</p>
            </div>
          )}

          {error && (
            <div className="mb-4 p-4 bg-red-500/20 border border-red-500/50 rounded-lg">
              <p className="text-red-400 text-center">{error}</p>
            </div>
          )}

          <div className="space-y-6">
            <div>
              <label 
                className="block text-cyan-400 uppercase tracking-wide text-sm mb-2"
                style={{ fontFamily: 'var(--font-myfont)' }}
              >
                Team Name *
              </label>
              <input
                type="text"
                value={teamName}
                onChange={(e) => setTeamName(e.target.value)}
                className="w-full bg-black/40 border border-cyan-500/30 rounded-lg px-4 py-3 text-white focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/20 transition-all"
                placeholder="Enter team name"
                disabled={loading}
              />
            </div>

            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-cyan-500/30"></div>
              </div>
              <div className="relative flex justify-center">
                <span 
                  className="px-4 bg-gradient-to-br from-[#0a0414] via-[#190a1e] to-[#280c30] text-cyan-400 text-sm uppercase tracking-wider"
                  style={{ fontFamily: 'var(--font-myfont)' }}
                >
                  Team Leader
                </span>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-gray-300 text-sm mb-2">Name *</label>
                <input
                  type="text"
                  value={leader.name}
                  onChange={(e) => setLeader({ ...leader, name: e.target.value })}
                  className="w-full bg-black/40 border border-cyan-500/30 rounded-lg px-4 py-2 text-white focus:border-cyan-400 focus:outline-none transition-all"
                  placeholder="Leader's name"
                  disabled={loading}
                />
              </div>

              <div>
                <label className="block text-gray-300 text-sm mb-2">Admission Number *</label>
                <input
                  type="text"
                  value={leader.rollNumber}
                  onChange={(e) => setLeader({ ...leader, rollNumber: e.target.value })}
                  className="w-full bg-black/40 border border-cyan-500/30 rounded-lg px-4 py-2 text-white focus:border-cyan-400 focus:outline-none transition-all"
                  placeholder="Admission number"
                  disabled={loading}
                />
              </div>

              <div>
                <label className="block text-gray-300 text-sm mb-2">Contact Number *</label>
                <input
                  type="tel"
                  value={leader.contact}
                  onChange={(e) => setLeader({ ...leader, contact: e.target.value })}
                  className="w-full bg-black/40 border border-cyan-500/30 rounded-lg px-4 py-2 text-white focus:border-cyan-400 focus:outline-none transition-all"
                  placeholder="Phone number"
                  disabled={loading}
                />
              </div>
            </div>

            {maxAdditionalMembers > 0 && (
              <>
                <div className="relative my-6">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-cyan-500/30"></div>
                  </div>
                  <div className="relative flex justify-center">
                    <span 
                      className="px-4 bg-gradient-to-br from-[#0a0414] via-[#190a1e] to-[#280c30] text-yellow-400 text-sm uppercase tracking-wider"
                      
                    >
                      Team Members ({members.length}/{maxAdditionalMembers})
                    </span>
                  </div>
                </div>

                <div className="space-y-4">
                  {members.map((member, index) => (
                    <div key={index} className="bg-black/40 border border-yellow-500/20 rounded-lg p-4">
                      <div className="flex justify-between items-center mb-3">
                        <span className="text-yellow-400 font-semibold">
                          Member {index + 1}
                        </span>
                        <button
                          type="button"
                          onClick={() => removeMember(index)}
                          className="text-red-400 hover:text-red-300 transition-colors"
                          disabled={loading}
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                          </svg>
                        </button>
                      </div>
                      <div className="space-y-3">
                        <input
                          type="text"
                          value={member.name}
                          onChange={(e) => updateMember(index, 'name', e.target.value)}
                          className="w-full bg-black/60 border border-yellow-500/30 rounded px-3 py-2 text-white focus:border-yellow-400 focus:outline-none transition-all"
                          placeholder="Member's name"
                          disabled={loading}
                        />
                        <input
                          type="text"
                          value={member.rollNumber}
                          onChange={(e) => updateMember(index, 'rollNumber', e.target.value)}
                          className="w-full bg-black/60 border border-yellow-500/30 rounded px-3 py-2 text-white focus:border-yellow-400 focus:outline-none transition-all"
                          placeholder="Admission number"
                          disabled={loading}
                        />
                      </div>
                    </div>
                  ))}

                  {members.length < maxAdditionalMembers && (
                    <button
                      type="button"
                      onClick={addMember}
                      className="w-full bg-black/40 border-2 border-yellow-500/30 border-dashed rounded-lg py-3 text-yellow-400 hover:border-yellow-400 hover:bg-yellow-500/10 transition-all duration-300 flex items-center justify-center gap-2"
                      style={{ fontFamily: 'var(--font-myfont)' }}
                      disabled={loading}
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                      </svg>
                      Add Member
                    </button>
                  )}
                </div>
              </>
            )}

            <button
              onClick={handleSubmit}
              disabled={loading}
              className="relative w-full bg-[#fcc700] text-black font-bold py-4 px-6 uppercase tracking-wider transition-all duration-300 hover:bg-[#ffd700] hover:shadow-lg hover:shadow-[#fcc700]/50 group overflow-hidden disabled:opacity-50 disabled:cursor-not-allowed"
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
                    <MixedFontText Text="Registering..."/>
                  </>
                ) : (
                  <>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Register Team
                  </>
                )}
              </span>
              {!loading && (
                <div className="absolute inset-0 bg-[#ffd700] transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300"></div>
              )}
            </button>

            <p className="mt-4 text-center text-gray-400 text-sm" style={{ fontFamily: 'var(--font-myfont)' }}>
              <MixedFontText Text={loading ? 'Please wait...' : 'Press ESC or click outside to close'}/>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default RegisterTeamModal;