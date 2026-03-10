const Header = ({ onOpen, count }) => (
  <header className="bg-slate-900/80 backdrop-blur-md p-5 flex justify-between items-center border-b border-white/10 sticky top-0 z-50">
    <h1 className="text-2xl font-black bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent">
      🎬 MOVIE WATCH
    </h1>
    <button 
      onClick={onOpen}
      className="bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2 rounded-lg font-bold transition flex items-center gap-2"
    >
      <i className="bi bi-bookmark-heart"></i> Mi Lista 
      <span className="bg-white text-indigo-600 px-2 rounded-full text-sm">{count}</span>
    </button>
  </header>
);
export default Header;