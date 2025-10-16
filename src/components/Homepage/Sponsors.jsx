import React from 'react'

function Sponsors() {
  return (
    <section className="relative py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center z-10">
        
        {/* Heading */}
        <div className="text-center mb-12">
          <h2 
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold"
            style={{ 
              fontFamily: 'var(--font-myfont)',
              color: '#ffffff',
              WebkitTextFillColor: '#ffffff',
              textFillColor: '#ffffff'
            }}
          >
            OUR SPONSORS
          </h2>
        </div>

        {/* Blur Background Container for Sponsors */}
        <div className="backdrop-blur-lg bg-white/5 border border-white/20 rounded-3xl p-8 md:p-12 max-w-6xl w-full shadow-2xl">
          
          {/* Sponsors Content */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 items-center justify-items-center">
            {/* Placeholder sponsor logos - Replace with actual sponsor images/logos */}
            {[ " ", " ", " ", " ", " ", " ", " ", " "].map((sponsor, index) => (
              <div 
                key={index}
                className="w-full h-32 bg-white/10 rounded-lg border border-white/20 flex items-center justify-center hover:bg-white/20 transition-all duration-300 hover:scale-105"
              >
                <span className="text-white/50 text-lg font-semibold">
                   {sponsor}
                </span>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  )
}

export default Sponsors