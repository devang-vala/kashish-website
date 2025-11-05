export default function AuthBackground({ children }) {
  return (
    <div className="min-h-screen relative flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay - Same as RotatingDisc/About page */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('https://res.cloudinary.com/dsh447lvk/image/upload/v1760971018/home-landing_u2o1qt.jpg')" }}
      >
        {/* Gradient overlay matching the website theme */}
        <div 
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(to bottom, rgba(18, 0, 40, 0.6), rgba(10, 10, 20, 0.7), rgba(10, 10, 10, 0.85))'
          }}
        ></div>
      </div>

      {/* Ambient Glow Effects - Pink/Purple theme matching website */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-pink-500/15 rounded-full blur-3xl"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/15 rounded-full blur-3xl"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-violet-600/10 rounded-full blur-3xl"></div>

      {/* Content Container */}
      <div className="relative z-10 w-full max-w-md mx-4 mt-24 mb-4">
        {children}
      </div>
    </div>
  );
}