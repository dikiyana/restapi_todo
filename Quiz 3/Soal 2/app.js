// app.js

const express = require('express');
const bodyParser = require('body-parser');
const GenresController = require('./controllers/GenresController');

const app = express();

// Middleware untuk parsing body request sebagai JSON
app.use(bodyParser.json());

// Route untuk menampilkan data seluruh genre
app.get('/genres', GenresController.index);

// Route untuk menyimpan genre baru ke database
app.post('/genres', GenresController.store);

// Route untuk mendapatkan data genre berdasarkan ID
app.get('/genres/:id', GenresController.show);

// Route untuk mengubah data genre berdasarkan ID
app.put('/genres/:id', GenresController.update);

// Route untuk menghapus data genre berdasarkan ID
app.delete('/genres/:id', GenresController.destroy);

// Port server
const port = 3000;

// Menjalankan server
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
