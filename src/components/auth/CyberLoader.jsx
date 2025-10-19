const CYBER_PINK = "#FF66CC";

export default function CyberLoader() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#0a0414] via-[#190a1e] to-[#280c30]">
      <div className="relative">
        <div
          className="w-16 h-16 border-4 border-t-transparent rounded-full animate-spin"
          style={{ borderColor: `${CYBER_PINK} transparent transparent transparent` }}
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <div
            className="w-12 h-12 border-4 border-b-transparent rounded-full animate-spin"
            style={{
              borderColor: `transparent transparent ${CYBER_PINK} transparent`,
              animationDirection: 'reverse',
              animationDuration: '0.8s'
            }}
          />
        </div>
      </div>
    </div>
  );
}