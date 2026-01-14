import { useTheme } from '../../context/ThemeContext';
import Switch from './ThemeToggle';

const ThemeDemo = () => {
    const { theme } = useTheme();

    return (
        <div className={`w-full py-12 px-4 transition-colors duration-500 rounded-3xl ${theme === 'dark' ? 'bg-slate-900 text-white' : 'bg-slate-50 text-slate-900'}`}>
            <div className="max-w-xl mx-auto text-center space-y-6">
                <div className="space-y-1">
                    <h2 className="text-2xl font-bold tracking-tight">Theme Switcher</h2>
                    <p className="text-xs uppercase tracking-widest opacity-50 font-bold">Try the heart toggle</p>
                </div>

                <div className="flex flex-col items-center space-y-8 py-4">
                    <div className="flex flex-col items-center space-y-2">
                        <div className="h-24 flex items-center justify-center">
                            <Switch />
                        </div>
                    </div>

                    <div className={`p-6 rounded-2xl shadow-xl transition-all duration-500 transform hover:scale-[1.02] w-full ${theme === 'dark' ? 'bg-slate-800 border border-slate-700' : 'bg-white border border-slate-200'}`}>
                        <div className="flex items-center gap-4 text-left">
                            <div className={`w-12 h-12 shrink-0 rounded-xl flex items-center justify-center ${theme === 'dark' ? 'bg-indigo-500/20 text-indigo-400' : 'bg-indigo-100 text-indigo-600'}`}>
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                                </svg>
                            </div>
                            <div>
                                <h3 className="text-lg font-bold">Adaptive Layout</h3>
                                <p className="text-sm opacity-70">
                                    I automatically respond to the global theme context.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ThemeDemo;
