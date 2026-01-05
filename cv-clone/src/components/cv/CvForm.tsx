// src/components/cv/CvForm.tsx
import React from 'react';
import { TemplateID, useCvStore } from '../../store/cvStore';
import { Profile } from '../../types/cv.d';

// A reusable input component for our form
const FormInput = ({ label, field, value, onChange }: { label: string, field: keyof Profile, value: string, onChange: (field: keyof Profile, value: string) => void }) => {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700">{label}</label>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(field, e.target.value)}
        className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
      />
    </div>
  );
};

// ... (inside CvForm component)

export const CvForm = () => {
  const { cv, updateProfile, updateSummary, setTemplate } = useCvStore();

  const handleProfileChange = (field: keyof Profile, value: string) => {
    updateProfile(field, value);
  };

  const handleTemplateChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setTemplate(event.target.value as TemplateID);
  };

  return (
    <div className="space-y-6">
      {/* Template Selector Section */}
      <div className="p-4 bg-white rounded-lg shadow">
        <h3 className="text-lg font-semibold mb-4">Template</h3>
        <select
          value={cv.template}
          onChange={handleTemplateChange}
          className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
        >
          <option value="modern">Modern</option>
          <option value="professional">Professional</option>
          {/* Add other templates as they are created */}
        </select>
      </div>

      {/* Profile Section */}
      <div className="p-4 bg-white rounded-lg shadow">
        <h3 className="text-lg font-semibold mb-4">Personal Information</h3>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <FormInput label="First Name" field="firstName" value={cv.profile.firstName} onChange={handleProfileChange} />
          <FormInput label="Last Name" field="lastName" value={cv.profile.lastName} onChange={handleProfileChange} />
          <FormInput label="Email" field="email" value={cv.profile.email} onChange={handleProfileChange} />
          <FormInput label="Phone" field="phone" value={cv.profile.phone} onChange={handleProfileChange} />
          <FormInput label="Address" field="address" value={cv.profile.address} onChange={handleProfileChange} />
          <FormInput label="LinkedIn" field="linkedin" value={cv.profile.linkedin} onChange={handleProfileChange} />
          <FormInput label="Website" field="website" value={cv.profile.website} onChange={handleProfileChange} />
        </div>
      </div>

      {/* Summary Section */}
      <div className="p-4 bg-white rounded-lg shadow">
        <h3 className="text-lg font-semibold mb-4">Summary</h3>
        <textarea
          value={cv.summary}
          onChange={(e) => updateSummary(e.target.value)}
          rows={5}
          className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
          placeholder="Briefly describe your professional background and goals."
        />
      </div>

      {/* Other sections (Experience, Education, etc.) will be added here */}
    </div>
  );
};
