
import React from 'react';
import { Patient } from '../types';

interface PatientDetailModalProps {
    patient: Patient;
    onClose: () => void;
}

const DetailItem: React.FC<{ label: string; value: React.ReactNode }> = ({ label, value }) => (
    <div className="py-3 sm:grid sm:grid-cols-3 sm:gap-4">
        <dt className="text-sm font-medium text-nhs-dark-grey">{label}</dt>
        <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">{value}</dd>
    </div>
);

const PatientDetailModal: React.FC<PatientDetailModalProps> = ({ patient, onClose }) => {
    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center p-4">
            <div className="bg-white rounded-lg shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col">
                <div className="flex justify-between items-center p-5 border-b border-gray-200">
                    <h2 className="text-2xl font-bold text-nhs-dark-blue">{patient.name} - Details</h2>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                <div className="p-6 overflow-y-auto">
                    <dl className="divide-y divide-gray-200">
                        <DetailItem label="Full Name" value={patient.name} />
                        <DetailItem label="Age" value={patient.age} />
                        <DetailItem label="Gender" value={patient.gender} />
                        <DetailItem label="Contact Number" value={patient.contact} />
                        <DetailItem label="Email Address" value={patient.email} />
                        <DetailItem label="Home Address" value={patient.address} />
                        <DetailItem label="Blood Group" value={<span className="font-mono bg-red-100 text-red-800 px-2 py-1 rounded-full text-xs font-bold">{patient.bloodGroup}</span>} />
                        <DetailItem label="Last Visit" value={new Date(patient.lastVisit).toLocaleDateString()} />
                        <DetailItem 
                            label="Medical History" 
                            value={
                                <ul className="list-disc list-inside">
                                    {patient.medicalHistory.map((item, index) => <li key={index}>{item}</li>)}
                                </ul>
                            } 
                        />
                    </dl>
                </div>

                <div className="p-4 border-t border-gray-200 bg-gray-50 flex justify-end">
                    <button 
                        onClick={onClose}
                        className="bg-nhs-dark-grey hover:bg-opacity-80 text-white font-bold py-2 px-6 rounded-md transition duration-300"
                    >
                        Close
                    </button>
                </div>
            </div>
        </div>
    );
};

export default PatientDetailModal;
