import React from 'react'

import Header from './component/Header'
import EventDetails from './component/EventDetails'
import Schedule from './component/Schedule'
import Footer from './component/Footer'


function app() {
  return (
    <section>
        <Header/>
        <EventDetails/>
        <Schedule/>
        <Footer/>
    </section>
  )
}

export default app
