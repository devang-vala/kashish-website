export default function Landing() {
  return (
    <div 
      className="w-screen h-screen flex items-center justify-center"
      style={{
        backgroundImage: "url('/home/home-landing.jpg')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        margin: 0,
        padding: 0,
        overflow: 'hidden'
      }}
    >
      <h1 className="text-4xl font-bold text-white">This is a landing page</h1>
    </div>
  );
}