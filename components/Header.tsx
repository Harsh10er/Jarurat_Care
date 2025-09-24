
import React from 'react';
import { Page } from '../types';

interface HeaderProps {
    currentPage: Page;
    onNavigate: (page: Page) => void;
}

const NavLink: React.FC<{
    page: Page;
    currentPage: Page;
    onNavigate: (page: Page) => void;
    children: React.ReactNode;
}> = ({ page, currentPage, onNavigate, children }) => {
    const isActive = currentPage === page;
    const activeClasses = 'text-nhs-dark-blue border-b-4 border-nhs-dark-blue';
    const inactiveClasses = 'text-nhs-dark-grey hover:text-nhs-dark-blue';

    return (
        <button
            onClick={() => onNavigate(page)}
            className={`font-bold text-lg px-3 py-4 transition-colors duration-200 ${isActive ? activeClasses : inactiveClasses}`}
        >
            {children}
        </button>
    );
};

const Header: React.FC<HeaderProps> = ({ currentPage, onNavigate }) => {
    return (
        <header className="bg-white shadow-md w-full">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    <div className="flex items-center">
                        <div className="bg-nhs-blue p-2">
                             <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                            </svg>
                        </div>
                        <h1 className="text-2xl font-extrabold text-nhs-blue ml-3">Jarurat Care</h1>
                    </div>
                    <nav className="hidden md:flex space-x-4">
                        <NavLink page="home" currentPage={currentPage} onNavigate={onNavigate}>Home</NavLink>
                        <NavLink page="patients" currentPage={currentPage} onNavigate={onNavigate}>Patients</NavLink>
                        <NavLink page="about" currentPage={currentPage} onNavigate={onNavigate}>About</NavLink>
                    </nav>
                </div>
                 <nav className="md:hidden flex justify-around border-t border-gray-200">
                    <NavLink page="home" currentPage={currentPage} onNavigate={onNavigate}>Home</NavLink>
                    <NavLink page="patients" currentPage={currentPage} onNavigate={onNavigate}>Patients</NavLink>
                    <NavLink page="about" currentPage={currentPage} onNavigate={onNavigate}>About</NavLink>
                </nav>
            </div>
        </header>
    );
};

export default Header;
