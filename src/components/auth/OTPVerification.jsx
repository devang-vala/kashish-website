import MixedFontText from '@/components/ui/MixedFontText';
const CYBER_YELLOW = "#fcc700";

export default function OTPVerification({ 
  email, 
  otp, 
  loading, 
  error, 
  onOtpChange, 
  onVerify, 
  onResend, 
  onBack 
}) {
  return (
    <div className="backdrop-blur-sm bg-black/60 border border-cyan-500/30 shadow-2xl shadow-cyan-500/20 p-8">
      <div className="absolute -top-2 -right-2 w-4 h-4 border-t-2 border-r-2 border-yellow-400"></div>
      <div className="absolute -bottom-2 -left-2 w-4 h-4 border-b-2 border-l-2 border-cyan-400"></div>

      <div className="mb-8">
        <h1 
          className="text-4xl font-bold mb-2 tracking-wider" 
          style={{ 
            fontFamily: 'var(--font-myfont)',
            color: CYBER_YELLOW
          }}
        >
          Verify Email
        </h1>
        <div className="h-1 w-20 bg-yellow-400"></div>
      </div>

      <p className="text-cyan-400 mb-6 text-center" style={{ fontFamily: 'var(--font-myfont)' }}>
        <MixedFontText text="We've sent a 6-digit code to" />  <br />
        <span className="font-medium text-yellow-400"><MixedFontText text={email} /> </span>
      </p>

      {error && (
        <div 
          className={`mb-4 p-3 border text-sm ${
            error.includes('successfully') 
              ? 'bg-green-500/20 border-green-500/50 text-green-300' 
              : 'bg-red-500/20 border-red-500/50 text-red-300'
          }`}
        >
          {error}
        </div>
      )}

      <form onSubmit={onVerify} className="space-y-6">
        <div>
          <label className="block text-cyan-400 text-sm mb-2 uppercase tracking-wide" style={{ fontFamily: 'var(--font-myfont)' }}>
            Enter OTP
          </label>
          <input
            type="text"
            placeholder="000000"
            value={otp}
            onChange={onOtpChange}
            disabled={loading}
            className="w-full px-4 py-3 bg-black/50 border border-cyan-500/50 text-white text-center text-xl tracking-widest placeholder-gray-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all"
            
            maxLength={6}
          />
        </div>

        <button
          type="submit"
          disabled={loading || otp.length !== 6}
          className="relative w-full bg-yellow-400 text-black font-bold py-3 px-6 uppercase tracking-wider transition-all duration-300 hover:bg-yellow-300 hover:shadow-lg hover:shadow-yellow-400/50 group overflow-hidden disabled:opacity-50"
          style={{
            clipPath: 'polygon(0 0, 100% 0, 100% calc(100% - 15px), calc(100% - 15px) 100%, 0 100%)',
            fontFamily: 'var(--font-myfont)'
          }}
        >
          <span className="relative z-10"><MixedFontText text={loading ? 'Verifying...' : 'Verify & Create Account'} /> </span>
          <div className="absolute inset-0 bg-yellow-300 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300"></div>
        </button>
      </form>

      <div className="text-center mt-6 space-y-2">
        <p className="text-gray-400 text-sm" style={{ fontFamily: 'var(--font-myfont)' }}>
          <MixedFontText text="Didn't receive the code?" />{' '}
          <button
            onClick={onResend}
            disabled={loading}
            className="text-yellow-400 hover:underline font-medium"
          >
            Resend OTP
          </button>
        </p>
        
        <button
          onClick={onBack}
          className="text-cyan-400 hover:text-cyan-300 text-sm"
          style={{ fontFamily: 'var(--font-myfont)' }}
        >
          ← Back to registration
        </button>
      </div>
    </div>
  );
}