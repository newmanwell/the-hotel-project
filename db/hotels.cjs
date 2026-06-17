const client = require("./client.cjs");

const createHotels = async(hotelName, hotelPrice, hotelDescription) => {
  try {
    await client.query(`
        INSERT INTO hotels (name, price, description)
        VALUES ('${hotelName}', ${hotelPrice}, '${hotelDescription}')
      `);
  } catch(err) {
    console.log(err);
  }
}

const getAllHotels = async() => {
  try {
   const { rows: allHotels } = await client.query(`
      SELECT * FROM hotels;
    `);

    return allHotels;
  } catch(err) {
    console.log(err);
  }
}

const getOneHotel = async(hotelId) => {
  try {
    const { rows } = await client.query(`
      SELECT * FROM hotels WHERE id=${hotelId};
      `);

      const theHotel = rows[0];
      return theHotel;
  } catch(err) {
    console.log(err);
  }
}

module.exports = { createHotels, getAllHotels, getOneHotel }