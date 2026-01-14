const Sidebar = ({ isSidebarOpen = false }) => {
    return (
        <aside
            className={`${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} fixed left-0 top-[73px] w-64 bg-gray-100 border-r border-gray-300 transition-transform duration-300 ease-in-out z-50 shadow-lg overflow-y-auto`}
            style={{ height: 'calc(100vh - 73px)' }}
        >
            <div className="p-6">
                <div className="mb-8">
                    <h2 className="text-xl font-semibold text-gray-800 mb-4">Navigation</h2>
                </div>

                <nav className="space-y-2">
                    <a href="#" className="block px-4 py-2 rounded-lg text-gray-700 hover:bg-indigo-100 hover:text-indigo-600 transition">
                        Dashboard
                    </a>
                    <a href="#" className="block px-4 py-2 rounded-lg text-gray-700 hover:bg-indigo-100 hover:text-indigo-600 transition">
                        Products
                    </a>
                    <a href="#" className="block px-4 py-2 rounded-lg text-gray-700 hover:bg-indigo-100 hover:text-indigo-600 transition">
                        Orders
                    </a>
                    <a href="#" className="block px-4 py-2 rounded-lg text-gray-700 hover:bg-indigo-100 hover:text-indigo-600 transition">
                        Customers
                    </a>
                    <a href="#" className="block px-4 py-2 rounded-lg text-gray-700 hover:bg-indigo-100 hover:text-indigo-600 transition">
                        Analytics
                    </a>
                    <a href="#" className="block px-4 py-2 rounded-lg text-gray-700 hover:bg-indigo-100 hover:text-indigo-600 transition">
                        Settings
                    </a>
                </nav>
            </div>
        </aside>
    );
};

export default Sidebar;
