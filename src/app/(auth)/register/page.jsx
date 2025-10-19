"use client";
import { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import RegistrationForm from '@/components/auth/RegistrationForm';
import OTPVerification from '@/components/auth/OTPVerification';
import SuccessScreen from '@/components/auth/SuccessScreen';
import AuthBackground from '@/components/auth/AuthBackground';
import CyberLoader from '@/components/auth/CyberLoader';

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
  const [isInitialLoading, setIsInitialLoading] = useState(true);
  const { user, googleLogin } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (user) {
      router.push('/');
    } else {
      setIsInitialLoading(false);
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

  const handleOtpChange = (e) => {
    const value = e.target.value.replace(/\D/g, '').slice(0, 6);
    setOtp(value);
    setError('');
  };

  // Show cyber loader while checking authentication
  if (isInitialLoading) {
    return <CyberLoader />;
  }

  return (
    <AuthBackground>
      {step === REGISTRATION_STEPS.SUCCESS && <SuccessScreen />}
      
      {step === REGISTRATION_STEPS.OTP_VERIFICATION && (
        <OTPVerification
          email={formData.email}
          otp={otp}
          loading={loading}
          error={error}
          onOtpChange={handleOtpChange}
          onVerify={handleVerifyOtp}
          onResend={handleResendOtp}
          onBack={() => setStep(REGISTRATION_STEPS.FORM)}
        />
      )}

      {step === REGISTRATION_STEPS.FORM && (
        <RegistrationForm
          formData={formData}
          loading={loading}
          error={error}
          onInputChange={handleInputChange}
          onSubmit={handleSendOtp}
          onGoogleLogin={handleGoogleLogin}
          onSwitchToLogin={() => router.push('/login')}
        />
      )}
    </AuthBackground>
  );
}