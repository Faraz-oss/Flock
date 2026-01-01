import Cards from '../../components/Cards'
import AboutUs from '../../components/AboutUs'
import Paragraph from '../../components/Paragraph'
import React from 'react'
import Impact from '../../components/Impact'
import Believe from '../../components/Believe'
import Meetingcard from '../../components/Meetingcard'
import Testimonials from '../../components/Testimonials'

const page = () => {
  return (
    <div>
      <Cards />
      <AboutUs />
      <Paragraph />
      <Impact />
      <Believe />
      <Meetingcard />
      <Testimonials />
    </div>
  )
}

export default page
