import { Link } from 'react-router-dom';

export const NotFound = () => (
    <div className="py-20 px-8 flex flex-col items-center text-center animate-in fade-in zoom-in duration-700">
        <div className="relative mb-8">
            <h2 className="text-9xl font-black text-slate-100 select-none">404</h2>
            <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-2xl font-bold text-indigo-600 bg-white px-4 py-1 rounded-lg shadow-sm border border-slate-100">Page Not Found</span>
            </div>
        </div>

        <p className="text-slate-500 max-w-sm mb-10 font-medium italic">
            "The path you entered in the emulator doesn't exist within this portfolio's protected sub-routes."
        </p>

        <Link
            to="/"
            className="inline-flex items-center gap-2 px-6 py-3 bg-slate-900 text-white rounded-xl font-bold shadow-lg hover:bg-black transition-all active:scale-95"
        >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="m15 18-6-6 6-6" />
            </svg>
            Back to Home
        </Link>


    </div>
);
