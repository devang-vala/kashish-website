import MixedFontText from "../ui/MixedFontText";
const CYBER_YELLOW = "#fcc700";

export default function RegistrationForm({ 
  formData, 
  loading, 
  error, 
  onInputChange, 
  onSubmit, 
  onGoogleLogin,
  onSwitchToLogin 
}) {
  return (
    <div className="backdrop-blur-sm bg-black/60 border border-pink-500/30 shadow-2xl shadow-pink-500/20 p-8 mt-6">
      <div className="absolute -top-2 -right-2 w-4 h-4 border-t-2 border-r-2 border-yellow-400"></div>
      <div className="absolute -bottom-2 -left-2 w-4 h-4 border-b-2 border-l-2 border-pink-400"></div>

      <div className="mb-8">
        <h1 
          className="text-4xl font-bold mb-2 tracking-wider" 
          style={{ 
            fontFamily: 'var(--font-myfont)',
            color: CYBER_YELLOW
          }}
        > 
          Join Kashish
        </h1>
        <div className="h-1 w-20 bg-yellow-400"></div>
      </div>

      {error && (
        <div className="mb-6 p-3 bg-red-500/20 border border-red-500/50 rounded text-red-300 text-sm" style={{ fontFamily: 'var(--font-myfont)' }}>
          <MixedFontText text={error} />
        </div>
      )}

      <form onSubmit={onSubmit} className="space-y-6">
        <div>
          <label className="block text-pink-400 text-sm mb-2 uppercase tracking-wide" style={{ fontFamily: 'var(--font-myfont)' }}>
            Email Address
          </label>
          <input
            type="email"
            placeholder="u25XXXXX@XXX.svnit.ac.in"
            value={formData.email}
            onChange={onInputChange('email')}
            disabled={loading}
            className="w-full px-4 py-3 bg-black/50 border border-pink-500/50 text-white placeholder-gray-500 focus:outline-none focus:border-pink-400 focus:ring-1 focus:ring-pink-400 transition-all"
          />
        </div>
        
        <div>
          <label className="block text-pink-400 text-sm mb-2 uppercase tracking-wide" style={{ fontFamily: 'var(--font-myfont)' }}>
            Full Name
          </label>
          <input
            type="text"
            placeholder="Enter your full name"
            maxLength={36}
            value={formData.displayName}
            onChange={onInputChange('displayName')}
            disabled={loading}
            className="w-full px-4 py-3 bg-black/50 border border-pink-500/50 text-white placeholder-gray-500 focus:outline-none focus:border-pink-400 focus:ring-1 focus:ring-pink-400 transition-all"
            
          />
        </div>
        
        <div>
          <label className="block text-pink-400 text-sm mb-2 uppercase tracking-wide" style={{ fontFamily: 'var(--font-myfont)' }}>
            Password
          </label>
          <input
            type="password"
            placeholder="Create a password"
            value={formData.password}
            maxLength={255}
            onChange={onInputChange('password')}
            disabled={loading}
            className="w-full px-4 py-3 bg-black/50 border border-pink-500/50 text-white placeholder-gray-500 focus:outline-none focus:border-pink-400 focus:ring-1 focus:ring-pink-400 transition-all"
           
          />
        </div>
        
        <div>
          <label className="block text-pink-400 text-sm mb-2 uppercase tracking-wide" style={{ fontFamily: 'var(--font-myfont)' }}>
            Confirm Password
          </label>
          <input
            type="password"
            placeholder="Confirm your password"
            value={formData.confirmPassword}
            maxLength={255}
            onChange={onInputChange('confirmPassword')}
            disabled={loading}
            className="w-full px-4 py-3 bg-black/50 border border-pink-500/50 text-white placeholder-gray-500 focus:outline-none focus:border-pink-400 focus:ring-1 focus:ring-pink-400 transition-all"
           
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="relative w-full bg-yellow-400 text-black font-bold py-3 px-6 uppercase tracking-wider transition-all duration-300 hover:bg-yellow-300 hover:shadow-lg hover:shadow-yellow-400/50 group overflow-hidden disabled:opacity-50"
          style={{
            clipPath: 'polygon(0 0, 100% 0, 100% calc(100% - 15px), calc(100% - 15px) 100%, 0 100%)',
            fontFamily: 'var(--font-myfont)'
          }}
        >
          <span className="relative z-10"><MixedFontText text={loading ? 'Sending OTP...' : 'Send Verification Code'} /></span>
          <div className="absolute inset-0 bg-yellow-300 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300"></div>
        </button>
      </form>

      <div className="relative my-8">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-pink-500/30"></div>
        </div>
        <div className="relative flex justify-center">
          <span className="px-4 bg-black/60 text-pink-400 text-sm uppercase tracking-wider" style={{ fontFamily: 'var(--font-myfont)' }}>
            Or
          </span>
        </div>
      </div>

      <button
        onClick={onGoogleLogin}
        disabled={loading}
        className="relative w-full bg-black/50 border-2 border-pink-400/50 text-pink-400 font-bold py-3 px-6 uppercase tracking-wider transition-all duration-300 hover:bg-pink-400 hover:text-black hover:border-pink-400 hover:shadow-lg hover:shadow-pink-400/50 group disabled:opacity-50"
        style={{
          clipPath: 'polygon(0 0, 100% 0, 100% calc(100% - 15px), calc(100% - 15px) 100%, 0 100%)',
          fontFamily: 'var(--font-myfont)'
        }}
      >
        <span className="relative z-10 flex items-center justify-center gap-2">
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
          </svg>
          Continue with Google
        </span>
      </button>

      <p className="mt-6 text-center text-gray-400 text-sm" style={{ fontFamily: 'var(--font-myfont)' }}>
        <MixedFontText text="Already have an account?" />{' '}
        <button onClick={onSwitchToLogin} className="text-yellow-400 hover:underline font-medium">
          Sign in
        </button>
      </p>
    </div>
  );
}