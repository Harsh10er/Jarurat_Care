
import React from 'react';

const AboutPage: React.FC = () => {
    return (
        <div className="bg-white p-8 rounded-lg shadow-lg">
            <h1 className="text-4xl font-extrabold text-nhs-dark-blue mb-6">About Jarurat Care</h1>
            
            <div className="space-y-6 text-lg text-nhs-dark-grey">
                <p>
                    Jarurat Care is a state-of-the-art digital solution designed to streamline patient record management for healthcare providers. Our mission is to empower medical professionals with the tools they need to deliver exceptional patient care efficiently and securely.
                </p>
                <p>
                    Inspired by the robustness and clarity of leading healthcare systems like the NHS, our platform focuses on a user-centric design, ensuring that critical information is always accessible, accurate, and easy to manage. We believe that by simplifying administrative tasks, we can help healthcare professionals focus on what matters most: their patients.
                </p>
                
                <div className="pt-4">
                    <h2 className="text-2xl font-bold text-nhs-dark-blue mb-3">Our Core Features</h2>
                    <ul className="list-disc list-inside space-y-2">
                        <li><strong>Centralized Patient Records:</strong> A single source of truth for all patient data.</li>
                        <li><strong>Powerful Search:</strong> Quickly find patients by name or other identifiers.</li>
                        <li><strong>Responsive Design:</strong> Access the dashboard on any device, from desktop to mobile.</li>
                        <li><strong>Secure & Private:</strong> Built with data security as a top priority.</li>
                        <li><strong>User-Friendly Interface:</strong> Intuitive design that requires minimal training.</li>
                    </ul>
                </div>

                <p className="pt-4">
                    We are committed to continuous improvement, working closely with healthcare professionals to evolve our platform and meet the ever-changing demands of the medical field.
                </p>
            </div>
        </div>
    );
};

export default AboutPage;
