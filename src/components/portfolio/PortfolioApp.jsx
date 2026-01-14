import { MemoryRouter as Router, Routes, Route } from 'react-router-dom';
import { Home } from './Home';
import { About } from './About';
import { Projects } from './Projects';
import { Contact } from './Contact';
import { NotFound } from './NotFound';
import { Navbar } from './Navbar';

const PortfolioApp = () => {
    return (
        <div className="w-full bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden min-h-[400px]">
            <Router initialEntries={['/']}>
                <div className="bg-slate-50 p-4 border-b border-gray-200 flex items-center justify-between">
                    <div>
                        <h1 className="text-xl font-bold text-slate-800">My Mini Portfolio</h1>
                        <p className="text-[10px] uppercase font-bold text-slate-400 tracking-widest mt-0.5">React Router Persistence Layer</p>
                    </div>
                    <div className="hidden md:block px-3 py-1 bg-indigo-100 rounded-full text-[10px] font-bold text-indigo-600 uppercase">
                        State: Isolated (MemoryRouter)
                    </div>
                </div>
                <Navbar />
                <div className="flex-1">
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/about" element={<About />} />
                        <Route path="/projects" element={<Projects />} />
                        <Route path="/contact" element={<Contact />} />
                        <Route path="*" element={<NotFound />} />
                    </Routes>
                </div>
            </Router>
        </div>
    );
};

export default PortfolioApp;
