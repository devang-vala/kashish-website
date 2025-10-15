import React from 'react'

function EventSection() {
  return (
    <div className="flex flex-row max-lg:flex-col w-full">
      
      {/* Event Heading */}
      <div className="flex-none w-[14%] max-lg:w-full flex items-center justify-center py-8 lg:py-0">
        <h1 
          className="font-bold whitespace-nowrap lg:rotate-[-90deg]"
          style={{ 
            transformOrigin: 'center', 
            fontFamily: 'var(--font-myfont)',
             fontSize: 'clamp(6rem, 12vw, 24rem)',
            color: '#ffffff !important',
            WebkitTextFillColor: '#ffffff',
            textFillColor: '#ffffff'
          }}
        >
          EVENTS
        </h1>
      </div>

      {/* Events Cards Layout */}
      <div className="flex-grow w-[86%] max-lg:w-full">
        {/* Desktop Grid Layout */}
        <div className="hidden lg:flex h-[105vh] p-4 gap-1.5">
          {/* Event Card 1 - 40% width */}
          <div 
            className="relative w-[45%] h-full group cursor-pointer transition-all duration-500 ease-out"
            // style={{
            //   background: 'linear-gradient(180deg, #6b4fc9 0%, #3d2470 30%, #1a0a2e 60%, #000000 100%)',
            //   transition: 'all 0.5s ease-out'
            // }}
            // onMouseEnter={(e) => {
            //   e.currentTarget.style.background = 'linear-gradient(180deg, #8b6fd8 0%, #5a3a9e 30%, #2d1650 60%, #0a0510 100%)'
            // }}
            // onMouseLeave={(e) => {
            //   e.currentTarget.style.background = 'linear-gradient(180deg, #6b4fc9 0%, #3d2470 30%, #1a0a2e 60%, #000000 100%)'
            // }}
          >
            {/* SVG Outline */}
            <svg
              viewBox="0 0 700 400"
              xmlns="http://www.w3.org/2000/svg"
              className="absolute inset-0 w-full h-full"
              preserveAspectRatio="none"
            >
              <path
                d="M10 390 
                   H690 
                   V10 
                   H150 
                   Q140 10 140 20 
                   V40 
                   H10 
                   Z"
                fill="none"
                stroke="white"
                strokeWidth="2"
                strokeLinejoin="round"
              />
            </svg>

            {/* Label outside top-left
            <div className="absolute top-[0.25%] left-[21%] px-2 text-lg md:text-xl font-semibold text-white">
              EVENT 1
            </div> */}

            {/* Inner empty box */}
            <div className="absolute bg-white top-[12%] left-[3%] right-[3%] bottom-[5%] border border-white rounded-sm"></div>
          </div>

          {/* Event Card 2 - 40% width */}
          <div 
            className="relative w-[40%] h-full group cursor-pointer transition-all duration-500 ease-out"
            // style={{
            //   background: 'linear-gradient(180deg, #6b4fc9 0%, #3d2470 30%, #1a0a2e 60%, #000000 100%)',
            //   transition: 'all 0.5s ease-out'
            // }}
            // onMouseEnter={(e) => {
            //   e.currentTarget.style.background = 'linear-gradient(180deg, #8b6fd8 0%, #5a3a9e 30%, #2d1650 60%, #0a0510 100%)'
            // }}
            // onMouseLeave={(e) => {
            //   e.currentTarget.style.background = 'linear-gradient(180deg, #6b4fc9 0%, #3d2470 30%, #1a0a2e 60%, #000000 100%)'
            // }}
          >
            {/* SVG Outline */}
            <svg
              viewBox="0 0 700 400"
              xmlns="http://www.w3.org/2000/svg"
              className="absolute inset-0 w-full h-full"
              preserveAspectRatio="none"
            >
              <path
                d="M10 390 
                   H690 
                   V10 
                   H150 
                   Q140 10 140 20 
                   V40 
                   H10 
                   Z"
                fill="none"
                stroke="white"
                strokeWidth="2"
                strokeLinejoin="round"
              />
            </svg>

            {/* Label outside top-left */}
            {/* <div className="absolute top-[0.25%] left-[21%] px-2 text-lg md:text-xl font-semibold text-white">
              EVENT 2
            </div> */}

            {/* Inner empty box */}
            <div className="absolute bg-white top-[12%] left-[3%] right-[3%] bottom-[5%] border border-white rounded-sm"></div>
          </div>

          {/* Checkout More Card - Remaining width */}
          <div 
            className="relative top-[2%] w-[20%] h-[96%] flex flex-col items-center justify-center border-2 border-white/20 rounded-lg group cursor-pointer"
            style={{
              background: 'linear-gradient(135deg, #1a0a2e 0%, #0f0515 50%, #000000 100%)'
            }}
          >
            {/* Top Arrows - Appear on Hover */}
            <div className="absolute top-8 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <span className="text-white text-4xl font-extrabold">&gt;</span>
              <span className="text-[#b8a6ff] text-4xl font-extrabold">&gt;</span>
              <span className="text-[#6b4fc9] text-4xl font-extrabold">&gt;</span>
            </div>

            {/* Text Content - Rotated 90 degrees left */}
            <div className="rotate-[-90deg]">
              <p 
                className="text-white text-7xl font-bold whitespace-nowrap"
                style={{ fontFamily: 'var(--font-myfont)' }}
              >
                CHECKOUT MORE
              </p>
            </div>

            {/* Bottom Arrows - Appear on Hover */}
            <div className="absolute bottom-8 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <span className="text-white text-4xl font-extrabold">&gt;</span>
              <span className="text-[#b8a6ff] text-4xl font-extrabold">&gt;</span>
              <span className="text-[#6b4fc9] text-4xl font-extrabold">&gt;</span>
            </div>
          </div>
        </div>

        {/* Mobile Layout */}
        <div className="lg:hidden flex flex-col gap-1.5 p-4">
          {/* Event Card 1 - Mobile */}
          <div 
            className="relative w-full h-[35rem] group cursor-pointer transition-all duration-500 ease-out"
            // style={{
            //   background: 'linear-gradient(180deg, #6b4fc9 0%, #3d2470 30%, #1a0a2e 60%, #000000 100%)',
            //   transition: 'all 0.5s ease-out'
            // }}
            // onMouseEnter={(e) => {
            //   e.currentTarget.style.background = 'linear-gradient(180deg, #8b6fd8 0%, #5a3a9e 30%, #2d1650 60%, #0a0510 100%)'
            // }}
            // onMouseLeave={(e) => {
            //   e.currentTarget.style.background = 'linear-gradient(180deg, #6b4fc9 0%, #3d2470 30%, #1a0a2e 60%, #000000 100%)'
            // }}
          >
            {/* SVG Outline */}
            <svg
              viewBox="0 0 700 400"
              xmlns="http://www.w3.org/2000/svg"
              className="absolute inset-0 w-full h-full"
              preserveAspectRatio="none"
            >
              <path
                d="M10 390 
                   H690 
                   V10 
                   H150 
                   Q140 10 140 20 
                   V40 
                   H10 
                   Z"
                fill="none"
                stroke="white"
                strokeWidth="2"
                strokeLinejoin="round"
              />
            </svg>
            {/* Inner empty box */}
            <div className="absolute bg-white top-[12%] left-[3%] right-[3%] bottom-[5%] border border-white rounded-sm"></div>
          </div>

          {/* Event Card 2 - Mobile */}
          <div 
            className="relative w-full h-[35rem] group cursor-pointer transition-all duration-500 ease-out"
            // style={{
            //   background: 'linear-gradient(180deg, #6b4fc9 0%, #3d2470 30%, #1a0a2e 60%, #000000 100%)',
            //   transition: 'all 0.5s ease-out'
            // }}
            // onMouseEnter={(e) => {
            //   e.currentTarget.style.background = 'linear-gradient(180deg, #8b6fd8 0%, #5a3a9e 30%, #2d1650 60%, #0a0510 100%)'
            // }}
            // onMouseLeave={(e) => {
            //   e.currentTarget.style.background = 'linear-gradient(180deg, #6b4fc9 0%, #3d2470 30%, #1a0a2e 60%, #000000 100%)'
            // }}
          >
            {/* SVG Outline */}
            <svg
              viewBox="0 0 700 400"
              xmlns="http://www.w3.org/2000/svg"
              className="absolute inset-0 w-full h-full"
              preserveAspectRatio="none"
            >
              <path
                d="M10 390 
                   H690 
                   V10 
                   H150 
                   Q140 10 140 20 
                   V40 
                   H10 
                   Z"
                fill="none"
                stroke="white"
                strokeWidth="2"
                strokeLinejoin="round"
              />
            </svg>
            {/* Inner empty box */}
            <div className="absolute bg-white top-[12%] left-[3%] right-[3%] bottom-[5%] border border-white rounded-sm"></div>
          </div>

          {/* Checkout More Card - Mobile Horizontal */}
          <div 
            className="relative w-full h-32 flex items-center justify-center border-2 border-white/20 rounded-lg group cursor-pointer"
            style={{
              background: 'linear-gradient(135deg, #1a0a2e 0%, #0f0515 50%, #000000 100%)'
            }}
          >
            

            {/* Text Content - Horizontal */}
            <div>
              <p 
                className="text-white text-4xl font-bold whitespace-nowrap"
                style={{ fontFamily: 'var(--font-myfont)' }}
              >
                CHECKOUT MORE
              </p>
            </div>

            
          </div>
        </div>
      </div>

    </div>
  )
}

export default EventSection