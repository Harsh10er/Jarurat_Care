
import React, { useState, useEffect, useMemo } from 'react';
import { Patient } from '../types';
import { mockPatients } from '../data/mockPatients';
import PatientCard from '../components/PatientCard';
import PatientDetailModal from '../components/PatientDetailModal';
import AddPatientModal from '../components/AddPatientModal';
import Spinner from '../components/Spinner';

const PatientsPage: React.FC = () => {
    const [patients, setPatients] = useState<Patient[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const [searchQuery, setSearchQuery] = useState<string>('');
    const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
    const [isAddModalOpen, setIsAddModalOpen] = useState<boolean>(false);

    useEffect(() => {
        setLoading(true);
        setError(null);
        // Simulate API call
        const timer = setTimeout(() => {
            try {
                setPatients(mockPatients);
            } catch (err) {
                setError('Failed to fetch patient data.');
            } finally {
                setLoading(false);
            }
        }, 1000);

        return () => clearTimeout(timer);
    }, []);

    const handleViewDetails = (patient: Patient) => {
        setSelectedPatient(patient);
    };

    const handleCloseDetailModal = () => {
        setSelectedPatient(null);
    };

    const handleAddPatient = (newPatient: Omit<Patient, 'id'>) => {
        const patientWithId = { ...newPatient, id: Date.now() };
        setPatients(prev => [patientWithId, ...prev]);
        setIsAddModalOpen(false);
    };

    const filteredPatients = useMemo(() => {
        return patients.filter(patient =>
            patient.name.toLowerCase().includes(searchQuery.toLowerCase())
        );
    }, [patients, searchQuery]);

    const renderContent = () => {
        if (loading) {
            return <Spinner />;
        }
        if (error) {
            return <div className="text-center text-red-500 bg-red-100 p-4 rounded-lg">{error}</div>;
        }
        if (filteredPatients.length === 0) {
            return <div className="text-center text-nhs-dark-grey p-4 bg-gray-100 rounded-lg">No patients found.</div>;
        }
        return (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredPatients.map(patient => (
                    <PatientCard key={patient.id} patient={patient} onViewDetails={handleViewDetails} />
                ))}
            </div>
        );
    };

    return (
        <div>
            <div className="bg-white p-6 rounded-lg shadow-lg mb-8">
                <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4">
                    <div>
                        <h1 className="text-3xl font-extrabold text-nhs-dark-blue">Patient Records</h1>
                        <p className="text-nhs-dark-grey mt-1">Search, view, and manage patient information.</p>
                    </div>
                     <button 
                        onClick={() => setIsAddModalOpen(true)}
                        className="bg-nhs-green hover:bg-opacity-90 text-white font-bold py-2 px-4 rounded-md flex items-center justify-center transition duration-300 w-full md:w-auto"
                    >
                         <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                           <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
                         </svg>
                        Add New Patient
                    </button>
                </div>
                <div className="mt-6 relative">
                     <input
                        type="text"
                        placeholder="Search patients by name..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full p-3 pl-10 border border-gray-300 rounded-md focus:ring-2 focus:ring-nhs-blue focus:border-transparent transition"
                    />
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                       <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" viewBox="0 0 20 20" fill="currentColor">
                           <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
                       </svg>
                    </div>
                </div>
            </div>

            {renderContent()}

            {selectedPatient && <PatientDetailModal patient={selectedPatient} onClose={handleCloseDetailModal} />}
            {isAddModalOpen && <AddPatientModal onAdd={handleAddPatient} onClose={() => setIsAddModalOpen(false)} />}
        </div>
    );
};

export default PatientsPage;
