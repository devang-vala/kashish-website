import Image from 'next/image'
import React from 'react'

function ThemeSection() {
  return (
    <div className="w-full px-4 py-12 lg:py-20">
      {/* Heading */}
      <div className="text-center mb-12">
        <h1 
          className="text-5xl md:text-6xl lg:text-9xl font-bold text-white"
          style={{ fontFamily: 'var(--font-myfont)' }}
        >
          THEME : COACHELLA
        </h1>
      </div>

      {/* Content Section - Responsive Layout */}
      <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 max-w-7xl mx-auto items-center">
        {/* Text Content - Left on Desktop, Top on Mobile */}
        <div className="w-full lg:w-1/2 px-8">
          <p className="text-white text-base md:text-lg lg:text-xl leading-relaxed text-justify">
            Coachella (officially called the Coachella Valley Music and Arts Festival) is one of the 
            world's most famous annual music and arts festivals, held in Indio, California. It features 
            performances from global artists across various genres—pop, rock, indie, hip-hop, and 
            electronic—alongside large-scale art installations, fashion showcases, and immersive 
            visual experiences. Coachella represents a vibrant blend of music, creativity, and culture, 
            known for its bohemian aesthetic and youthful energy.
          </p>
        </div>

        {/* Image Content - Right on Desktop, Bottom on Mobile */}
        <div className="w-full lg:w-1/2">
          <div className="relative w-full h-64 md:h-80 lg:h-96 rounded-lg overflow-hidden border-2 border-white/20">
            {/* Placeholder - Replace with your image */}
            <Image
              src="/coachella1.png"
              alt="Coachella Festival"
              layout="fill"
              objectFit="cover"
              className="transition-transform duration-500 ease-in-out group-hover:scale-110"
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default ThemeSection