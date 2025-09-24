import React, { useState, useEffect } from 'react';
import { Page } from '../types';

interface HomePageProps {
    onNavigate: (page: Page) => void;
}

const slideshowImages = [
    'https://images.unsplash.com/photo-1576091160550-2173dba999ab?q=80&w=2070&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1538108149393-fbbd81895907?q=80&w=2128&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1551192015-e0c921f05756?q=80&w=2070&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1629424641513-5a3d70200871?q=80&w=2070&auto=format&fit=crop',
];

const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    // Preload images to prevent blank screen during transitions
    useEffect(() => {
        slideshowImages.forEach((src) => {
            const img = new Image();
            img.src = src;
        });
    }, []);

    // Effect to cycle through images
    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentImageIndex((prevIndex) => (prevIndex + 1) % slideshowImages.length);
        }, 10000); // Change image every 10 seconds

        return () => clearInterval(timer); // Cleanup on component unmount
    }, []);

    return (
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
            {/* Hero Section */}
            <div 
                className="relative h-96 overflow-hidden" 
                aria-label="Slideshow of medical professionals at work"
            >
                {slideshowImages.map((imageUrl, index) => (
                     <div
                        key={imageUrl}
                        className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ease-in-out ${index === currentImageIndex ? 'opacity-100' : 'opacity-0'}`}
                        style={{ backgroundImage: `url('${imageUrl}')` }}
                        aria-hidden={index !== currentImageIndex}
                    />
                ))}
                
                <div className="absolute inset-0 bg-nhs-dark-blue bg-opacity-60" />

                <div className="relative h-full flex flex-col justify-center items-center text-center text-white p-4">
                    <h1 className="text-4xl md:text-6xl font-extrabold leading-tight tracking-tight [text-shadow:_2px_2px_8px_rgba(0,0,0,0.5)]">
                        Welcome to Jarurat Care
                    </h1>
                    <p className="text-lg md:text-xl mt-4 max-w-3xl [text-shadow:_1px_1px_4px_rgba(0,0,0,0.5)]">
                        A new standard in patient record management, inspired by the best for the best.
                    </p>
                    <button
                        onClick={() => onNavigate('patients')}
                        className="mt-8 bg-nhs-green hover:bg-opacity-90 text-white font-bold py-3 px-10 rounded-lg text-lg transition-transform transform hover:scale-105 duration-300 shadow-lg"
                    >
                        View Patient Dashboard
                    </button>
                </div>
            </div>

            <div className="p-8 md:p-12">
                {/* Features Section */}
                <section className="text-center">
                    <h2 className="text-3xl font-bold text-nhs-dark-blue mb-4">A New Standard in Patient Care</h2>
                    <p className="text-lg text-nhs-dark-grey max-w-3xl mx-auto mb-12">
                        We provide a secure, intuitive, and efficient platform to help you focus on what truly matters - your patients.
                    </p>
                    <div className="grid md:grid-cols-3 gap-8">
                        {/* Feature 1 */}
                        <div className="flex flex-col items-center">
                            <div className="bg-nhs-light-blue text-white rounded-full p-4 mb-4">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" /></svg>
                            </div>
                            <h3 className="text-xl font-bold text-nhs-dark-blue mb-2">Efficient Record Management</h3>
                            <p className="text-nhs-dark-grey">Centralize patient data with easy-to-navigate profiles, medical histories, and visit logs.</p>
                        </div>
                        {/* Feature 2 */}
                        <div className="flex flex-col items-center">
                            <div className="bg-nhs-light-blue text-white rounded-full p-4 mb-4">
                               <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                            </div>
                            <h3 className="text-xl font-bold text-nhs-dark-blue mb-2">Powerful Search & Filter</h3>
                            <p className="text-nhs-dark-grey">Instantly find patient records with a responsive and powerful search functionality.</p>
                        </div>
                        {/* Feature 3 */}
                        <div className="flex flex-col items-center">
                            <div className="bg-nhs-light-blue text-white rounded-full p-4 mb-4">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
                            </div>
                            <h3 className="text-xl font-bold text-nhs-dark-blue mb-2">Secure & Compliant</h3>
                            <p className="text-nhs-dark-grey">Your data is protected with state-of-the-art security, ensuring patient confidentiality.</p>
                        </div>
                    </div>
                </section>

                {/* Testimonial Section */}
                <section className="mt-20 bg-nhs-grey p-8 rounded-lg">
                    <div className="max-w-3xl mx-auto text-center">
                         <svg className="w-12 h-12 mx-auto mb-4 text-nhs-light-blue" fill="currentColor" viewBox="0 0 32 32" aria-hidden="true">
                            <path d="M9.352,4C4.456,4,0,8.456,0,13.352c0,3.544,2.08,6.632,5.064,8.128L5.16,24.32c-0.12,0.36-0.024,0.76,0.24,0.984 c0.136,0.112,0.304,0.168,0.472,0.168c0.16,0,0.328-0.048,0.472-0.152l3.328-2.184c0.552,0.064,1.104,0.104,1.672,0.104 c4.896,0,9.352-4.456,9.352-9.352S14.248,4,9.352,4z M22.648,4c-4.896,0-9.352,4.456-9.352,9.352c0,0.448,0.048,0.888,0.12,1.32 c-1.28-2.12-1.9-4.464-1.9-6.968C11.516,8.456,15.976,4,20.872,4c4.896,0,9.352,4.456,9.352,9.352c0,3.544-2.08,6.632-5.064,8.128 L25.256,24.32c-0.12,0.36-0.024,0.76,0.24,0.984c0.136,0.112,0.304,0.168,0.472,0.168c0.16,0,0.328-0.048,0.472-0.152 l3.328-2.184C30.296,23,30.84,23.04,31.4,23.04c4.896,0,9.352-4.456,9.352-9.352S27.544,4,22.648,4z"/>
                        </svg>
                        <blockquote className="text-xl italic font-medium text-nhs-dark-blue">
                            <p>"Jarurat Care has transformed our patient management workflow. It's intuitive, fast, and has everything we need in one place. It has allowed us to spend more time with our patients and less on administration."</p>
                        </blockquote>
                        <cite className="block font-bold text-nhs-dark-grey mt-6 not-italic">
                            — Dr. Evelyn Reed, Lead Practitioner
                        </cite>
                    </div>
                </section>

                {/* Final CTA Section */}
                <section className="mt-20 text-center">
                    <h2 className="text-3xl font-bold text-nhs-dark-blue mb-4">Ready to Streamline Your Practice?</h2>
                    <p className="text-lg text-nhs-dark-grey max-w-2xl mx-auto mb-8">
                        Join leading healthcare professionals who trust Jarurat Care for their patient record management needs.
                    </p>
                    <button
                        onClick={() => onNavigate('patients')}
                        className="bg-nhs-blue hover:bg-nhs-dark-blue text-white font-bold py-4 px-12 rounded-lg text-xl transition-transform transform hover:scale-105 duration-300 shadow-lg"
                    >
                        Explore the Dashboard
                    </button>
                </section>
            </div>
        </div>
    );
};

export default HomePage;
