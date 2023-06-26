// controllers/GenresController.js

let genres = [
    { id: 1, name: 'Open World' },
    { id: 2, name: 'Action' },
    { id: 3, name: 'RPG' }
  ];
  
  let games = [
    { id: 1, title: 'Minecraft', gameplay: 'Minecraft is a 3D sandbox game that has no required goals to accomplish, allowing players a large amount of freedom in choosing how to play the game.', release_date: '2011-11-18', genre_id: 1 },
    { id: 2, title: 'Grand Theft Auto: San Andreas', gameplay: 'Grand Theft Auto: San Andreas is an action-adventure game with role-playing and stealth elements.', release_date: '2004-10-26', genre_id: 1 },
    { id: 3, title: 'The Witcher 3: Wild Hunt', gameplay: 'The Witcher 3: Wild Hunt is an action role-playing game played in an open world environment.', release_date: '2015-05-19', genre_id: 2 },
    { id: 4, title: 'Final Fantasy VII Remake', gameplay: 'Final Fantasy VII Remake is a role-playing game played from a third-person perspective.', release_date: '2020-04-10', genre_id: 3 }
  ];
  
  // Mendapatkan data genre dengan game-game terkait
  function show(req, res) {
    const genreId = parseInt(req.params.id);
    const genre = genres.find(genre => genre.id === genreId);
  
    if (genre) {
      const genreGames = games.filter(game => game.genre_id === genreId);
      const response = {
        id: genre.id,
        name: genre.name,
        games: genreGames
      };
      res.json(response);
    } else {
      res.status(404).json({ message: 'Genre not found' });
    }
  }
  
  module.exports = {
    show
  };
  