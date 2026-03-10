const WatchlistModal = ({ watchlist, onClose, onRemove }) => (
  <div className="fixed inset-0 bg-black bg-opacity-75 flex justify-center items-center z-50 p-4">
    <div className="bg-gray-900 w-full max-w-md rounded-xl p-6 border border-gray-700">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold text-white">Mi Watchlist</h2>
        <button onClick={onClose} className="text-gray-400 hover:text-white text-2xl">&times;</button>
      </div>
      
      <div className="max-h-96 overflow-y-auto">
        {watchlist.length === 0 ? (
          <p className="text-gray-500 text-center py-4">No hay películas en tu lista.</p>
        ) : (
          watchlist.map(movie => (
            <div key={movie.id} className="flex items-center justify-between border-b border-gray-800 py-3">
              <div className="flex items-center gap-3">
                <img src={movie.image} className="w-12 h-16 object-cover rounded" alt="" />
                <span className="text-white font-medium">{movie.title}</span>
              </div>
              <button 
                onClick={() => onRemove(movie.id)}
                className="text-red-500 hover:bg-red-500 hover:text-white p-2 rounded transition"
              >
                Eliminar
              </button>
            </div>
          ))
        )}
      </div>
      
      <button 
        onClick={onClose}
        className="mt-6 w-full bg-gray-700 text-white py-2 rounded-lg hover:bg-gray-600"
      >
        Cerrar
      </button>
    </div>
  </div>
);

export default WatchlistModal;