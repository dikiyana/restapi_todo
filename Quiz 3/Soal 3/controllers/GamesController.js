// controllers/GamesController.js

let games = [
    { id: 1, title: 'Minecraft', gameplay: 'Minecraft is a 3D sandbox game that has no required goals to accomplish, allowing players a large amount of freedom in choosing how to play the game.', release_date: '2011-11-18', genre_id: 1 },
    { id: 2, title: 'The Witcher 3: Wild Hunt', gameplay: 'The Witcher 3: Wild Hunt is an action role-playing game played in an open world environment.', release_date: '2015-05-19', genre_id: 2 },
    { id: 3, title: 'Grand Theft Auto V', gameplay: 'Grand Theft Auto V is an action-adventure game played from either a third-person or first-person perspective.', release_date: '2013-09-17', genre_id: 3 }
  ];
  let nextId = 4;
  
  // Menampilkan data seluruh game
  function index(req, res) {
    res.json(games);
  }
  
  // Menyimpan game baru ke database
  function store(req, res) {
    const newGame = req.body;
    newGame.id = nextId++;
    games.push(newGame);
    res.json({ message: 'Game created successfully' });
  }
  
  // Mendapatkan data game berdasarkan ID
  function show(req, res) {
    const gameId = parseInt(req.params.id);
    const game = games.find(game => game.id === gameId);
    
    if (game) {
      res.json(game);
    } else {
      res.status(404).json({ message: 'Game not found' });
    }
  }
  
  // Mengubah data game berdasarkan ID
  function update(req, res) {
    const gameId = parseInt(req.params.id);
    const updatedGame = req.body;
    const index = games.findIndex(game => game.id === gameId);
    
    if (index !== -1) {
      games[index] = { id: gameId, ...updatedGame };
      res.json({ message: 'Game updated successfully' });
    } else {
      res.status(404).json({ message: 'Game not found' });
    }
  }
  
  // Menghapus data game berdasarkan ID
  function destroy(req, res) {
    const gameId = parseInt(req.params.id);
    const index = games.findIndex(game => game.id === gameId);
    
    if (index !== -1) {
      games.splice(index, 1);
      res.json({ message: 'Game deleted successfully' });
    } else {
      res.status(404)

    }
}
  