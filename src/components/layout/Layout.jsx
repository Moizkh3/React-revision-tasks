import { useState } from 'react';
import { cloneElement, Children } from 'react';

const Layout = ({ children }) => {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    const toggleSidebar = () => {
        setIsSidebarOpen(!isSidebarOpen);
    };

    // Pass props to children components
    const childrenWithProps = Children.map(children, child => {
        if (child && child.type && (child.type.name === 'Header' || child.type.name === 'Sidebar')) {
            return cloneElement(child, { isSidebarOpen, toggleSidebar });
        }
        return child;
    });

    return (
        <div className="flex flex-col min-h-screen relative">
            {childrenWithProps}
        </div>
    );
};

export default Layout;
