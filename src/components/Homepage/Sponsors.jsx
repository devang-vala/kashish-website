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

        {/* Blur Background Container for Sponsor */}
        <div className="backdrop-blur-lg bg-white/5 border border-white/20 rounded-3xl p-8 md:p-12 max-w-md w-full shadow-2xl">
          
          {/* Sponsor Content */}
          <div className="flex flex-col items-center gap-6">
            {/* Sponsor Card */}
            <div className="w-72 h-72 bg-white/10 rounded-lg border border-white/20 flex items-center justify-center hover:bg-white/20 transition-all duration-300 hover:scale-105 overflow-hidden">
              <img 
                src="https://res.cloudinary.com/dsh447lvk/image/upload/v1761576503/monster_yr24iy.jpg" 
                alt="Beverage Partner Logo" 
                className="w-full h-full object-contain p-4"
              />
            </div>
            
            {/* Beverage Partner Text */}
            <h3 
              className="text-2xl md:text-3xl font-semibold text-white"
              style={{ 
                fontFamily: 'var(--font-myfont)',
                color: '#ffffff',
              }}
            >
              Beverage Partner
            </h3>
          </div>

        </div>
      </div>
    </section>
  )
}

export default Sponsors