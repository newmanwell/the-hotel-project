const { getAllHotels, getOneHotel } = require('./db/hotels.cjs');

const client = require('./db/client.cjs');
client.connect();

const express = require('express');
const app = express();

app.use(express.static(`${__dirname}/dist`));

// app.get('/', (req, res, next) => {
//   res.sendFile(`${__dirname}/dist/index.html`);
// });

app.get('/api/hotels', async(req, res, next) => {
  try {
    const getHotels = await getAllHotels();
    res.send(getHotels);
  } catch(err) {
    next(err);
  } 
});

app.get('/api/hotels/:id', async(req, res, next) => {
  try {
    const { id } = req.params;
    const singleHotel = await getOneHotel(id);

    if(!singleHotel) {
      next({status: 400, message: 'Invalid Selection'});
    }

    res.send(singleHotel);
  } catch(err) {
    next(err);
  }
});

app.use((req, res, next) => {
  next({status: 404, message: 'Page Not Found'});
});

app.use((err, req, res, next) => {
  res.status(err.status).send(err.message);
});

const PORT = process.env.PORT || 3000
app.listen(PORT, () => {
  console.log(`Connected to port ${PORT}`)
});