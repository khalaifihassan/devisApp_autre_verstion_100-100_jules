import React from 'react';
import { useResumeStore } from '../../store/useResumeStore';
import { Plus, Trash2 } from 'lucide-react';

export const EducationForm: React.FC = () => {
  const { currentResume, updateResumeData } = useResumeStore();

  if (!currentResume) return null;
  const { education } = currentResume.data;

  const handleAdd = () => {
    const newEdu = {
      id: crypto.randomUUID(),
      school: '',
      degree: '',
      fieldOfStudy: '',
      startDate: '',
      endDate: '',
      current: false,
      description: '',
    };
    updateResumeData({ education: [...education, newEdu] });
  };

  const handleUpdate = (id: string, updates: any) => {
    updateResumeData({
      education: education.map(edu => edu.id === id ? { ...edu, ...updates } : edu)
    });
  };

  const handleRemove = (id: string) => {
    updateResumeData({
      education: education.filter(edu => edu.id !== id)
    });
  };

  return (
    <div className="space-y-4 p-4 bg-white rounded-lg shadow-sm border border-gray-100">
      <div className="flex justify-between items-center border-b pb-2">
        <h3 className="text-lg font-semibold text-gray-800">Formation</h3>
        <button
          onClick={handleAdd}
          className="p-1 bg-primary-500 text-white rounded-full hover:bg-primary-600 transition-colors"
        >
          <Plus size={20} />
        </button>
      </div>

      <div className="space-y-6">
        {education.map((edu) => (
          <div key={edu.id} className="p-4 border rounded-md relative group">
            <button
              onClick={() => handleRemove(edu.id)}
              className="absolute top-2 right-2 text-gray-400 hover:text-red-500 transition-colors"
            >
              <Trash2 size={18} />
            </button>
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2">
                <label className="block text-sm font-medium text-gray-700">École / Université</label>
                <input
                  type="text"
                  value={edu.school}
                  onChange={(e) => handleUpdate(edu.id, { school: e.target.value })}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm border p-2"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Diplôme</label>
                <input
                  type="text"
                  value={edu.degree}
                  onChange={(e) => handleUpdate(edu.id, { degree: e.target.value })}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm border p-2"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Domaine d'études</label>
                <input
                  type="text"
                  value={edu.fieldOfStudy}
                  onChange={(e) => handleUpdate(edu.id, { fieldOfStudy: e.target.value })}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm border p-2"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Date de début</label>
                <input
                  type="text"
                  value={edu.startDate}
                  onChange={(e) => handleUpdate(edu.id, { startDate: e.target.value })}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm border p-2"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Date de fin</label>
                <input
                  type="text"
                  value={edu.endDate}
                  onChange={(e) => handleUpdate(edu.id, { endDate: e.target.value })}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm border p-2"
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
