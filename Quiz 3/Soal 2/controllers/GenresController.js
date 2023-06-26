// controllers/GenresController.js

let genres = [
    { id: 1, name: 'Action' },
    { id: 2, name: 'Comedy' },
    { id: 3, name: 'Drama' }
  ];
  let nextId = 4;
  
  // Menampilkan data seluruh genre
  function index(req, res) {
    res.json(genres);
  }
  
  // Menyimpan genre baru ke database
  function store(req, res) {
    const newGenre = req.body;
    newGenre.id = nextId++;
    genres.push(newGenre);
    res.json({ message: 'Genre created successfully' });
  }
  
  // Mendapatkan data genre berdasarkan ID
  function show(req, res) {
    const genreId = parseInt(req.params.id);
    const genre = genres.find(genre => genre.id === genreId);
    
    if (genre) {
      res.json(genre);
    } else {
      res.status(404).json({ message: 'Genre not found' });
    }
  }
  
  // Mengubah data genre berdasarkan ID
  function update(req, res) {
    const genreId = parseInt(req.params.id);
    const updatedGenre = req.body;
    const index = genres.findIndex(genre => genre.id === genreId);
    
    if (index !== -1) {
      genres[index] = { id: genreId, ...updatedGenre };
      res.json({ message: 'Genre updated successfully' });
    } else {
      res.status(404).json({ message: 'Genre not found' });
    }
  }
  
  // Menghapus data genre berdasarkan ID
  function destroy(req, res) {
    const genreId = parseInt(req.params.id);
    const index = genres.findIndex(genre => genre.id === genreId);
    
    if (index !== -1) {
      genres.splice(index, 1);
      res.json({ message: 'Genre deleted successfully' });
    } else {
      res.status(404).json({ message: 'Genre not found' });
    }
  }
  
  module.exports = {
    index,
    store,
    show,
    update,
    destroy
  };
  