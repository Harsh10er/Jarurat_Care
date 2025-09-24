
import React from 'react';
import { Patient } from '../types';

interface PatientCardProps {
    patient: Patient;
    onViewDetails: (patient: Patient) => void;
}

const PatientCard: React.FC<PatientCardProps> = ({ patient, onViewDetails }) => {
    return (
        <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden flex flex-col">
            <div className="p-5 flex-grow">
                <h3 className="text-xl font-bold text-nhs-dark-blue truncate">{patient.name}</h3>
                <div className="text-nhs-dark-grey mt-2 space-y-2">
                    <p className="flex items-center">
                         <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-nhs-blue" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                        </svg>
                        Age: {patient.age}
                    </p>
                     <p className="flex items-center">
                         <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-nhs-blue" viewBox="0 0 20 20" fill="currentColor">
                            <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                        </svg>
                        {patient.contact}
                    </p>
                </div>
            </div>
            <div className="bg-gray-50 p-4 border-t border-gray-200">
                <button
                    onClick={() => onViewDetails(patient)}
                    className="w-full bg-nhs-blue hover:bg-nhs-dark-blue text-white font-bold py-2 px-4 rounded-md transition duration-300"
                >
                    View Details
                </button>
            </div>
        </div>
    );
};

export default PatientCard;
