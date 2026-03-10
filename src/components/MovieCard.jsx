const MovieCard = ({ movie, onAdd, isAdded }) => (
  <div className="bg-gray-800 rounded-lg overflow-hidden shadow-lg transition-transform hover:scale-105">
    <img src={movie.image} alt={movie.title} className="w-full h-64 object-cover" />
    <div className="p-4">
      <h3 className="text-white font-bold text-lg mb-2">{movie.title}</h3>
      <button 
        disabled={isAdded}
        onClick={() => onAdd(movie)}
        className={`w-full py-2 rounded font-semibold transition ${
          isAdded ? 'bg-gray-600 text-gray-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700 text-white'
        }`}
      >
        {isAdded ? "En tu lista" : "Agregar a mi lista"}
      </button>
    </div>
  </div>
);

export default MovieCard;