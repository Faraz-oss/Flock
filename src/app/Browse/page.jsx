import Total from '../../components/Total'
import Introduction from '../../components/Introduction'
import Profit from '../../components/Profit'
import React from 'react'
import Events from '../../components/Events'
import PastEvents from '../../components/PastEvents'
import Map from '../../components/Map'
import Touch from '../../components/Touch'

export default function page() {
  return (
    <div>
      <Profit />
      <Introduction />
      <Total />
      <Events />
      <PastEvents />
      <Map />
      <Touch />
    </div>
  )
}
