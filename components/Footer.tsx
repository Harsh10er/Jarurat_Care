
import React from 'react';

const Footer: React.FC = () => {
    return (
        <footer className="bg-nhs-dark-blue text-white mt-12">
            <div className="container mx-auto py-6 px-4 sm:px-6 lg:px-8 text-center">
                <p>&copy; {new Date().getFullYear()} Jarurat Care. All rights reserved.</p>
                <p className="text-sm text-gray-300 mt-2">Providing excellent care for a healthier community.</p>
            </div>
        </footer>
    );
};

export default Footer;
