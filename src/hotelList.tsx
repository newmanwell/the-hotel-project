import { useEffect, useState } from 'react'

type Hotel = {
  id: number;
  name: string;
}

const hotelList = () => {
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
    <ul>
          {
            allHotels.map((oneHotel) => (
              <li key={ oneHotel.id }>{ oneHotel.name }</li>
            ))
          }
       </ul>
  )
}

export default hotelList;