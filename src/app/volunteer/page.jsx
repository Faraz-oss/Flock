import React from 'react'
import Profile from '../../components/Profile'
import Skills from '../../components/Skills'
import Form from '../../components/Form'
import History from '../../components/History'
import Createevents from '../../components/Createevents'

export default function page() {
  return (
    <div>
        <Profile />
        <Skills />
        <Form />
        <History />
        <Createevents />
    </div>
  )
}
