const express = require('express');
const mongoose = require('mongoose');
const fs = require('fs');
const cors = require('cors');

const app = express();
const port = 3050;

app.use(cors());
app.use(express.json());

const carsData = JSON.parse(fs.readFileSync('car_records.json', 'utf8'));

mongoose.connect('mongodb://mongo_db:27017/', { dbName: 'carsInventory' });

const Cars = require('./inventory');

Cars.deleteMany({})
  .then(() => Cars.insertMany(carsData.cars))
  .catch((error) => console.error('Error loading car data:', error));

const mileageFilter = (mileage) => {
  if (mileage === 50000) {
    return { $lte: 50000 };
  } else if (mileage === 100000) {
    return { $gt: 50000, $lte: 100000 };
  } else if (mileage === 150000) {
    return { $gt: 100000, $lte: 150000 };
  } else if (mileage === 200000) {
    return { $gt: 150000, $lte: 200000 };
  }
  return { $gt: 200000 };
};

const priceFilter = (price) => {
  if (price === 20000) {
    return { $lte: 20000 };
  } else if (price === 40000) {
    return { $gt: 20000, $lte: 40000 };
  } else if (price === 60000) {
    return { $gt: 40000, $lte: 60000 };
  } else if (price === 80000) {
    return { $gt: 60000, $lte: 80000 };
  }
  return { $gt: 80000 };
};

const sendCars = async (res, query) => {
  try {
    const documents = await Cars.find(query);
    res.json(documents);
  } catch (error) {
    res.status(500).json({ error: 'Error fetching documents' });
  }
};

app.get('/', (req, res) => {
  res.send('Welcome to the Mongoose API');
});

app.get('/cars/:id', (req, res) => {
  sendCars(res, { dealer_id: req.params.id });
});

app.get('/carsbymake/:id/:make', (req, res) => {
  sendCars(res, { dealer_id: req.params.id, make: req.params.make });
});

app.get('/carsbymodel/:id/:model', (req, res) => {
  sendCars(res, { dealer_id: req.params.id, model: req.params.model });
});

app.get('/carsbymaxmileage/:id/:mileage', (req, res) => {
  const mileage = parseInt(req.params.mileage, 10);
  sendCars(res, { dealer_id: req.params.id, mileage: mileageFilter(mileage) });
});

app.get('/carsbyprice/:id/:price', (req, res) => {
  const price = parseInt(req.params.price, 10);
  sendCars(res, { dealer_id: req.params.id, price: priceFilter(price) });
});

app.get('/carsbyyear/:id/:year', (req, res) => {
  const year = parseInt(req.params.year, 10);
  sendCars(res, { dealer_id: req.params.id, year: { $gte: year } });
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
