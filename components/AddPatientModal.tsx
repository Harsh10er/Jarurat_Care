
import React, { useState } from 'react';
import { Patient } from '../types';

interface AddPatientModalProps {
    onAdd: (newPatient: Omit<Patient, 'id'>) => void;
    onClose: () => void;
}

const initialFormState = {
    name: '',
    age: '',
    gender: 'Other' as Patient['gender'],
    contact: '',
    email: '',
    address: '',
    bloodGroup: '',
    lastVisit: '',
    medicalHistory: '',
};


const AddPatientModal: React.FC<AddPatientModalProps> = ({ onAdd, onClose }) => {
    const [formData, setFormData] = useState(initialFormState);
    const [errors, setErrors] = useState<Partial<typeof initialFormState>>({});

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const validateForm = () => {
        const newErrors: Partial<typeof initialFormState> = {};
        if (!formData.name.trim()) newErrors.name = 'Name is required';
        if (!formData.age || +formData.age <= 0) newErrors.age = 'A valid age is required';
        if (!formData.contact.trim()) newErrors.contact = 'Contact number is required';
        if (!formData.email.trim() || !/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'A valid email is required';
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!validateForm()) return;

        const newPatient: Omit<Patient, 'id'> = {
            ...formData,
            age: Number(formData.age),
            medicalHistory: formData.medicalHistory.split(',').map(item => item.trim()).filter(Boolean),
            lastVisit: formData.lastVisit || new Date().toISOString().split('T')[0],
        };
        onAdd(newPatient);
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center p-4">
            <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col">
                <div className="flex justify-between items-center p-5 border-b border-gray-200">
                    <h2 className="text-2xl font-bold text-nhs-dark-blue">Add New Patient</h2>
                    <button type="button" onClick={onClose} className="text-gray-400 hover:text-gray-600">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                    </button>
                </div>
                <div className="p-6 overflow-y-auto grid grid-cols-1 md:grid-cols-2 gap-4">
                    {Object.keys(initialFormState).map((key) => {
                        const fieldKey = key as keyof typeof initialFormState;
                        const isError = !!errors[fieldKey];
                        const inputType = fieldKey === 'age' ? 'number' : fieldKey === 'email' ? 'email' : 'text';
                        
                        if (fieldKey === 'gender') {
                            return (
                                <div key={fieldKey} className="md:col-span-2">
                                <label className="block text-sm font-medium text-nhs-dark-grey capitalize">{fieldKey}</label>
                                <select name={fieldKey} value={formData[fieldKey]} onChange={handleChange} className={`mt-1 block w-full p-2 border ${isError ? 'border-red-500' : 'border-gray-300'} rounded-md focus:ring-nhs-blue focus:border-nhs-blue`}>
                                    <option>Male</option>
                                    <option>Female</option>
                                    <option>Other</option>
                                </select>
                                </div>
                            );
                        }
                        
                         if (fieldKey === 'medicalHistory') {
                            return (
                                <div key={fieldKey} className="md:col-span-2">
                                    <label htmlFor={fieldKey} className="block text-sm font-medium text-nhs-dark-grey capitalize">Medical History (comma separated)</label>
                                    <textarea id={fieldKey} name={fieldKey} value={formData[fieldKey]} onChange={handleChange} rows={3} className={`mt-1 block w-full p-2 border ${isError ? 'border-red-500' : 'border-gray-300'} rounded-md focus:ring-nhs-blue focus:border-nhs-blue`} />
                                </div>
                            );
                        }

                        return(
                        <div key={fieldKey}>
                            <label htmlFor={fieldKey} className="block text-sm font-medium text-nhs-dark-grey capitalize">{fieldKey.replace(/([A-Z])/g, ' $1')}</label>
                            <input type={inputType} id={fieldKey} name={fieldKey} value={formData[fieldKey]} onChange={handleChange} className={`mt-1 block w-full p-2 border ${isError ? 'border-red-500' : 'border-gray-300'} rounded-md focus:ring-nhs-blue focus:border-nhs-blue`} />
                            {isError && <p className="text-red-500 text-xs mt-1">{errors[fieldKey]}</p>}
                        </div>
                        );
                    })}
                </div>
                <div className="p-4 border-t border-gray-200 bg-gray-50 flex justify-end space-x-3">
                    <button type="button" onClick={onClose} className="bg-nhs-dark-grey hover:bg-opacity-80 text-white font-bold py-2 px-6 rounded-md transition duration-300">Cancel</button>
                    <button type="submit" className="bg-nhs-green hover:bg-opacity-90 text-white font-bold py-2 px-6 rounded-md transition duration-300">Add Patient</button>
                </div>
            </form>
        </div>
    );
};

export default AddPatientModal;
