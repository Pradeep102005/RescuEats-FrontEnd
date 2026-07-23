const Feed = () => {
  return (
    <div className="flex-1 flex flex-col items-center justify-center p-8 bg-slate-50 text-slate-900">
      <div className="max-w-xl text-center space-y-6">
        <h1 className="text-4xl font-extrabold bg-gradient-to-r from-violet-600 via-fuchsia-600 to-pink-600 bg-clip-text text-transparent">
          Welcome to the Surplass Feed
        </h1>
        <p className="text-slate-600 text-lg">
          Connecting local businesses with excess food to people and organizations that need it. Register or log in to start.
        </p>
        <div className="flex justify-center gap-4">
          <a
            href="/login"
            className="px-6 py-3 rounded-xl bg-violet-600 font-semibold text-white hover:bg-violet-700 transition-all shadow-lg shadow-violet-500/25"
          >
            Go to Sign Up / Sign In
          </a>
        </div>
      </div>
    </div>
  );
};

export default Feed;
