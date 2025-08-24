import React from 'react'
import Reservationform from './components/Reservationform'
import {ToastContainer} from 'react-toastify'

export const backendUrl = 'http://localhost:4000'

const App = () => {
  return (
    <div>
      <ToastContainer/>
      <Reservationform/>
    </div>
  )
}

export default App