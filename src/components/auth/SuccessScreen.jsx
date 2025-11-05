import MixedFontText from "../ui/MixedFontText";
const CYBER_YELLOW = "#fcc700";

export default function SuccessScreen() {
  return (
    <div className="backdrop-blur-sm bg-black/60 border border-cyan-500/30 shadow-2xl shadow-cyan-500/20 p-8 text-center">
      <div className="absolute -top-2 -right-2 w-4 h-4 border-t-2 border-r-2 border-yellow-400"></div>
      <div className="absolute -bottom-2 -left-2 w-4 h-4 border-b-2 border-l-2 border-cyan-400"></div>
      
      <div className="mb-6">
        <div className="w-16 h-16 bg-yellow-400 rounded-full flex items-center justify-center mx-auto mb-4">
          <span className="text-black text-2xl font-bold">✓</span>
        </div>
        <MixedFontText 
          text="Registration Successful!"
          className="text-2xl font-bold mb-2" 
          style={{ 
            color: CYBER_YELLOW 
          }}
        />
        <p className="text-cyan-400" style={{ fontFamily: 'var(--font-myfont)' }}>
          <MixedFontText text="Your account has been created successfully. You can now sign in with your email and password." />
        </p>
      </div>
      <p className="text-gray-400 text-sm" style={{ fontFamily: 'var(--font-myfont)' }}>
        <MixedFontText text="Redirecting to login..." />
      </p>
    </div>
  );
}