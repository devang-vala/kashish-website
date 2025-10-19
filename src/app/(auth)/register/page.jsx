"use client";
import { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';

const REGISTRATION_STEPS = {
  FORM: 'form',
  OTP_VERIFICATION: 'otp_verification',
  SUCCESS: 'success'
};

export default function RegisterPage() {
  const [step, setStep] = useState(REGISTRATION_STEPS.FORM);
  const [formData, setFormData] = useState({
    email: '',
    displayName: '',
    password: '',
    confirmPassword: ''
  });
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { user, googleLogin } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (user) {
      router.push('/');
    }
  }, [user, router]);

  const handleInputChange = (field) => (e) => {
    setFormData(prev => ({ ...prev, [field]: e.target.value }));
    setError('');
  };

  const handleSendOtp = async (e) => {
    e.preventDefault();
    
    const { email, displayName, password, confirmPassword } = formData;
    
    if (!email || !displayName || !password || !confirmPassword) {
      setError('Please fill in all fields');
      return;
    }

    const nameRegex = /^[A-Za-z\s]+$/;

    if (!nameRegex.test(displayName)) {
      setError('Name can only contain letters and spaces');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await fetch('/api/auth/send-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          email, 
          displayName, 
          password 
        }),
      });

      const data = await response.json();
      
      if (!data.ok) {
        throw new Error(data.message);
      }

      setStep(REGISTRATION_STEPS.OTP_VERIFICATION);
    } catch (err) {
      setError(err.message || 'Failed to send OTP');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    
    if (!otp || otp.length !== 6) {
      setError('Please enter a valid 6-digit OTP');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await fetch('/api/auth/verify-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          email: formData.email,
          otp: otp.trim()
        }),
      });

      const data = await response.json();
      
      if (!data.ok) {
        throw new Error(data.message);
      }

      setStep(REGISTRATION_STEPS.SUCCESS);
      
      // Redirect to login after a short delay
      setTimeout(() => {
        router.push('/login');
      }, 2000);
      
    } catch (err) {
      setError(err.message || 'Invalid OTP');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setLoading(true);
    setError('');
    
    try {
      await googleLogin();
      router.push('/');
    } catch (err) {
      setError(err.message || 'Google registration failed');
    } finally {
      setLoading(false);
    }
  };

  const handleResendOtp = async () => {
    setLoading(true);
    setError('');
    
    try {
      const response = await fetch('/api/auth/send-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          email: formData.email, 
          displayName: formData.displayName, 
          password: formData.password 
        }),
      });

      const data = await response.json();
      
      if (data.ok) {
        setError('');
        // Show success message briefly
        setError('OTP sent successfully!');
        setTimeout(() => setError(''), 3000);
      } else {
        throw new Error(data.message);
      }
    } catch (err) {
      setError(err.message || 'Failed to resend OTP');
    } finally {
      setLoading(false);
    }
  };

  if (step === REGISTRATION_STEPS.SUCCESS) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-white/10 p-8 rounded-lg border border-white/20 text-center">
          <div className="mb-6">
            <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-white text-2xl">✓</span>
            </div>
            <h1 className="text-2xl font-bold text-white mb-2">Registration Successful!</h1>
            <p className="text-white/80">
              Your account has been created successfully. You can now sign in with your email and password.
            </p>
          </div>
          <p className="text-white/60 text-sm">Redirecting to login...</p>
        </div>
      </div>
    );
  }

  if (step === REGISTRATION_STEPS.OTP_VERIFICATION) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-white/10 p-8 rounded-lg border border-white/20">
          <div className="text-center mb-6">
            <h1 className="text-2xl font-bold text-white mb-2">Verify Your Email</h1>
            <p className="text-white/80">
              We've sent a 6-digit code to <br />
              <span className="font-medium text-yellow-400">{formData.email}</span>
            </p>
          </div>

          {error && (
            <div className={`mb-4 p-3 rounded text-sm ${
              error.includes('successfully') 
                ? 'bg-green-500/20 border border-green-500/50 text-green-300' 
                : 'bg-red-500/20 border border-red-500/50 text-red-300'
            }`}>
              {error}
            </div>
          )}

          <form onSubmit={handleVerifyOtp} className="space-y-4">
            <div>
              <input
                type="text"
                placeholder="Enter 6-digit OTP"
                value={otp}
                onChange={(e) => {
                  const value = e.target.value.replace(/\D/g, '').slice(0, 6);
                  setOtp(value);
                  setError('');
                }}
                disabled={loading}
                className="w-full p-3 bg-white/5 border border-white/20 rounded text-white placeholder:text-white/60 text-center text-xl tracking-widest focus:outline-none focus:border-blue-500"
                maxLength={6}
              />
            </div>

            <button
              type="submit"
              disabled={loading || otp.length !== 6}
              className="w-full p-3 bg-blue-600 hover:bg-blue-700 text-white rounded font-medium disabled:opacity-50"
            >
              {loading ? 'Verifying...' : 'Verify & Create Account'}
            </button>
          </form>

          <div className="text-center mt-6 space-y-2">
            <p className="text-white/60 text-sm">
              Didn't receive the code?{' '}
              <button
                onClick={handleResendOtp}
                disabled={loading}
                className="text-yellow-400 hover:underline font-medium"
              >
                Resend OTP
              </button>
            </p>
            
            <button
              onClick={() => setStep(REGISTRATION_STEPS.FORM)}
              className="text-white/60 hover:text-white text-sm"
            >
              ← Back to registration
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white/10 p-8 rounded-lg border border-white/20">
        <div className="text-center mb-6">
          <h1 className="text-2xl font-bold text-white mb-2">Register</h1>
          <p className="text-white/80">Join Kashish 2K25</p>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-500/20 border border-red-500/50 rounded text-red-300 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSendOtp} className="space-y-4">
          <div>
            <input
              type="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleInputChange('email')}
              disabled={loading}
              className="w-full p-3 bg-white/5 border border-white/20 rounded text-white placeholder:text-white/60 focus:outline-none focus:border-blue-500"
            />
          </div>
          
          <div>
            <input
              type="text"
              placeholder="Full Name"
              value={formData.displayName}
              maxlength="36"
              onChange={handleInputChange('displayName')}
              disabled={loading}
              className="w-full p-3 bg-white/5 border border-white/20 rounded text-white placeholder:text-white/60 focus:outline-none focus:border-blue-500"
            />
          </div>
          
          <div>
            <input
              type="password"
              placeholder="Create password"
              value={formData.password}
              maxlength="255"
              onChange={handleInputChange('password')}
              disabled={loading}
              className="w-full p-3 bg-white/5 border border-white/20 rounded text-white placeholder:text-white/60 focus:outline-none focus:border-blue-500"
            />
          </div>
          
          <div>
            <input
              type="password"
              placeholder="Confirm password"
              value={formData.confirmPassword}
              onChange={handleInputChange('confirmPassword')}
              disabled={loading}
              maxlength="255"
              className="w-full p-3 bg-white/5 border border-white/20 rounded text-white placeholder:text-white/60 focus:outline-none focus:border-blue-500"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full p-3 bg-blue-600 hover:bg-blue-700 text-white rounded font-medium disabled:opacity-50"
          >
            {loading ? 'Sending OTP...' : 'Send Verification Code'}
          </button>
        </form>

        <div className="flex items-center my-6">
          <div className="flex-1 border-t border-white/20"></div>
          <span className="px-3 text-white/60 text-sm">OR</span>
          <div className="flex-1 border-t border-white/20"></div>
        </div>

        <button
          onClick={handleGoogleLogin}
          disabled={loading}
          className="w-full p-3 bg-white text-black rounded font-medium hover:bg-gray-100 disabled:opacity-50"
        >
          Continue with Google
        </button>

        <div className="text-center mt-6">
          <p className="text-white/60 text-sm">
            Already have an account?{' '}
            <a href="/login" className="text-yellow-400 hover:underline font-medium">
              Sign in
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
