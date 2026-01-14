import { useState, useEffect } from 'react';

const JokeGenerator = () => {
    const [joke, setJoke] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchJoke = async () => {
        setLoading(true);
        setError(null);
        try {
            const response = await fetch('https://official-joke-api.appspot.com/random_joke');
            if (!response.ok) {
                throw new Error('Failed to fetch joke');
            }
            const data = await response.json();
            setJoke(data);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchJoke();
    }, []);

    return (
        <div className="w-full py-20 px-4 bg-gradient-to-br from-indigo-50 via-white to-purple-50">
            <div className="max-w-2xl mx-auto">
                <div className="relative group">
                    {/* Decorative elements */}
                    <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl blur opacity-25 group-hover:opacity-40 transition duration-1000 group-hover:duration-200"></div>

                    <div className="relative bg-white/80 backdrop-blur-xl p-8 md:p-12 rounded-2xl shadow-xl border border-white/20">
                        <div className="flex flex-col items-center text-center space-y-8">
                            <div className="inline-flex items-center justify-center p-3 bg-indigo-100 rounded-xl text-indigo-600">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M7 10h10" />
                                    <path d="M12 14h5" />
                                    <path d="M7 6h10" />
                                    <path d="M21 12A9 9 0 0 1 12 21A9 9 0 0 1 3 12A9 9 0 0 1 12 3A9 9 0 0 1 21 12Z" />
                                </svg>
                            </div>

                            <div className="space-y-4 min-h-[160px] flex flex-col justify-center w-full">
                                {loading ? (
                                    <div className="flex flex-col items-center space-y-4 animate-pulse">
                                        <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                                        <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                                    </div>
                                ) : error ? (
                                    <div className="text-red-500 animate-in fade-in slide-in-from-bottom-4 duration-500">
                                        <p className="font-semibold">Oops! Something went wrong.</p>
                                        <p className="text-sm opacity-80">{error}</p>
                                    </div>
                                ) : joke ? (
                                    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
                                        <h3 className="text-2xl md:text-3xl font-bold text-slate-900 leading-tight mb-4">
                                            {joke.setup}
                                        </h3>
                                        <p className="text-xl text-indigo-600 font-medium italic">
                                            "{joke.punchline}"
                                        </p>
                                    </div>
                                ) : null}
                            </div>

                            <button
                                onClick={fetchJoke}
                                disabled={loading}
                                className={`
                                    group relative inline-flex items-center justify-center px-8 py-3 font-bold text-white transition-all duration-200 bg-indigo-600 font-pj rounded-xl focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-600
                                    ${loading ? 'opacity-50 cursor-not-allowed' : 'hover:bg-indigo-700 active:scale-95'}
                                `}
                            >
                                <span className={`${loading ? 'animate-spin mr-2' : ''}`}>
                                    {loading ? (
                                        <svg className="w-5 h-5" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                                        </svg>
                                    ) : (
                                        <svg className="w-5 h-5 mr-2 group-hover:rotate-12 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                                        </svg>
                                    )}
                                </span>
                                {loading ? 'Fetching...' : 'Tell Me Another'}
                            </button>
                        </div>
                    </div>
                </div>

                <p className="text-center mt-8 text-slate-400 text-sm">
                    Random jokes powered by the Official Joke API
                </p>
            </div>
        </div>
    );
};

export default JokeGenerator;
