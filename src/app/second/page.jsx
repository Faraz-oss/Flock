import Searchbar from '../../components/Searchbar'
import Reusable from '../../components/Reusable'
import React from 'react'
import Blogs from '../../components/Blogs'
import Topics from '../../components/Topics'
import Testimonials from '../../components/Testimonials'


export default function page() {
  return (
    <div>
      <Searchbar />
      <Reusable />
      <Blogs />
      <Topics />
      <Testimonials />
    </div>
  )
}
