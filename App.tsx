
import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import PatientsPage from './pages/PatientsPage';
import AboutPage from './pages/AboutPage';
import { Page } from './types';


const App: React.FC = () => {
    const [currentPage, setCurrentPage] = useState<Page>('home');

    const handleNavigate = useCallback((page: Page) => {
        setCurrentPage(page);
    }, []);

    const renderPage = () => {
        switch (currentPage) {
            case 'home':
                return <HomePage onNavigate={handleNavigate} />;
            case 'patients':
                return <PatientsPage />;
            case 'about':
                return <AboutPage />;
            default:
                return <HomePage onNavigate={handleNavigate} />;
        }
    };

    return (
        <div className="flex flex-col min-h-screen font-sans">
            <Header currentPage={currentPage} onNavigate={handleNavigate} />
            <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {renderPage()}
            </main>
            <Footer />
        </div>
    );
};

export default App;
