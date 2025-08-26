const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

let sensors = [
  { id: 1, temperature: 35, humidity: 45, windSpeed: 12, latitude: -33.7, longitude: 150.3 },
  { id: 2, temperature: 40, humidity: 30, windSpeed: 15, latitude: -33.8, longitude: 150.4 },
  { id: 3, temperature: 38, humidity: 50, windSpeed: 10, latitude: -33.6, longitude: 150.5 }
];

app.use(express.static('public'));




app.get('/api/sensors', (req, res) => {
  sensors = sensors.map(sensor => ({
    ...sensor,
    temperature: +(sensor.temperature + (Math.random() * 2 - 1)).toFixed(1),
    humidity: +(sensor.humidity + (Math.random() * 3 - 1.5)).toFixed(1),
    windSpeed: +(sensor.windSpeed + (Math.random() * 2 - 1)).toFixed(1),
  }));
  res.json(sensors);
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
