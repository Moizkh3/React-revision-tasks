export const Contact = () => (
    <div className="p-8 animate-in fade-in duration-500">
        <h2 className="text-3xl font-bold text-slate-900 mb-4">Contact Me</h2>
        <form className="space-y-4 max-w-md">
            <div>
                <label className="block text-sm font-medium text-slate-700">Name</label>
                <input type="text" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border" />
            </div>
            <div>
                <label className="block text-sm font-medium text-slate-700">Message</label>
                <textarea className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border" rows="3"></textarea>
            </div>
            <button type="button" className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition">Send Message</button>
        </form>
    </div>
);
