import EventSection from '@/components/homepage/EventSection'
import Landing from '@/components/homepage/Landing'
import ThemeSection from '@/components/homepage/ThemeSection'
import React from 'react'

function page() {
  return (
    <div>
      <Landing/>
      {/* <EventsSection/> */}  

      <section className="snap-section events-section flex flex-col items-center justify-center z-20 px-4 py-20">
            <ThemeSection />
          </section>

      {/* PANEL 3: Events Section */}
          <section className="snap-section events-section flex flex-col items-center justify-center z-20 px-4 py-20">
            <EventSection />
          </section>

          
    </div>
  )
}

export default page