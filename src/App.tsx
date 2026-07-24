import './App.css'
import HotelList from './hotelList.tsx'
import { Routes, Route } from 'react-router-dom'

const App = () => {

  return (
    <>
      <section>
       <h1>The Hotel Project</h1>
        <Routes>
          <Route path="/" element={ <HotelList /> } />
        </Routes>
      </section>
    </>
  )
}

export default App
