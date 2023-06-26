// app.js

const express = require('express');
const bodyParser = require('body-parser');
const GamesController = require('./controllers/GamesController');

const app = express();

// Middleware untuk parsing body request sebagai JSON
app.use(bodyParser.json());

// Route untuk menampilkan data seluruh game
app.get('/game', GamesController.index);

// Route untuk menyimpan game baru ke database
app.post('/game', GamesController.store);

// Route untuk mendapatkan data game berdasarkan ID
app.get('/game/:id', GamesController.show);

// Route untuk mengubah data game berdasarkan ID
app.put('/game/:id', GamesController.update);

// Route untuk menghapus data game berdasarkan ID
app.delete('/game/:id', GamesController.destroy);

// Port server
const port = 3000;

// Menjalankan server
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
