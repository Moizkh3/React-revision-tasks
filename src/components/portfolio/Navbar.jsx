import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';

export const Navbar = () => {
    const [path, setPath] = useState('');
    const navigate = useNavigate();

    const handleSearch = (e) => {
        e.preventDefault();
        if (path.trim()) {
            // Ensure path starts with /
            const formattedPath = path.startsWith('/') ? path : `/${path}`;
            navigate(formattedPath);
            setPath('');
        }
    };

    return (
        <nav className="p-4 border-b border-gray-100 mb-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex flex-wrap gap-4 lg:gap-8">
                <Link to="/" className="text-sm font-semibold text-slate-500 hover:text-indigo-600 transition-colors uppercase tracking-wider">Home</Link>
                <Link to="/about" className="text-sm font-semibold text-slate-500 hover:text-indigo-600 transition-colors uppercase tracking-wider">About</Link>
                <Link to="/projects" className="text-sm font-semibold text-slate-500 hover:text-indigo-600 transition-colors uppercase tracking-wider">Projects</Link>
                <Link to="/contact" className="text-sm font-semibold text-slate-500 hover:text-indigo-600 transition-colors uppercase tracking-wider">Contact</Link>
            </div>

            <form onSubmit={handleSearch} className="relative group max-w-xs">
                <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                    <span className="text-slate-400 text-xs font-bold font-mono">/</span>
                </div>
                <input
                    type="text"
                    value={path}
                    onChange={(e) => setPath(e.target.value)}
                    placeholder="Enter path (e.g. secret)"
                    className="pl-7 pr-4 py-2 bg-slate-100 border-none rounded-xl text-xs font-medium focus:ring-2 focus:ring-indigo-500 outline-none w-full transition-all"
                />
                <button
                    type="submit"
                    className="absolute right-2 top-1.5 p-1 px-2 bg-white rounded-lg text-[10px] font-black text-indigo-600 shadow-sm hover:bg-indigo-600 hover:text-white transition-colors"
                >
                    GO
                </button>
            </form>
        </nav>
    );
};
