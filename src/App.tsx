import { useEffect, useState } from 'react'
import './App.css'

type Hotel = {
  id: number;
  name: string;
}

const App = () => {
  const [allHotels, setAllHotels] = useState<Hotel[]>([]);

  useEffect(() => {
    const getAllHotels = async() => {
      const response = await fetch('/api/hotels');
      const retrievedHotels: Hotel[] = await response.json();
      setAllHotels(retrievedHotels);
    }

    getAllHotels();
  }, []);

  return (
    <>
      <section>
       <h1>The Hotel Project</h1>
       <ul>
          {
            allHotels.map((oneHotel) => (
              <li key={ oneHotel.id }>{ oneHotel.name }</li>
            ))
          }
       </ul>
      </section>
    </>
  )
}

export default App
