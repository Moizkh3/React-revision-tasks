export const Projects = () => (
    <div className="p-8 animate-in fade-in duration-500">
        <h2 className="text-3xl font-bold text-slate-900 mb-4">My Projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
            <div className="p-4 border rounded-xl bg-indigo-50 border-indigo-100">
                <h3 className="font-bold text-indigo-900">Project One</h3>
                <p className="text-indigo-700">A cool project using React Hooks.</p>
            </div>
            <div className="p-4 border rounded-xl bg-purple-50 border-purple-100">
                <h3 className="font-bold text-purple-900">Project Two</h3>
                <p className="text-purple-700">An interactive dashboard with Tailwind.</p>
            </div>
        </div>
    </div>
);
