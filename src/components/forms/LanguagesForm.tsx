import React from 'react';
import { useResumeStore } from '../../store/useResumeStore';
import { Plus, Trash2 } from 'lucide-react';

export const LanguagesForm: React.FC = () => {
  const { currentResume, updateResumeData } = useResumeStore();

  if (!currentResume) return null;
  const { languages } = currentResume.data;

  const handleAdd = () => {
    const newLang = {
      id: crypto.randomUUID(),
      name: '',
      level: 'B2',
    };
    updateResumeData({ languages: [...languages, newLang] });
  };

  const handleUpdate = (id: string, updates: any) => {
    updateResumeData({
      languages: languages.map(l => l.id === id ? { ...l, ...updates } : l)
    });
  };

  const handleRemove = (id: string) => {
    updateResumeData({
      languages: languages.filter(l => l.id !== id)
    });
  };

  return (
    <div className="space-y-4 p-4 bg-white rounded-lg shadow-sm border border-gray-100">
      <div className="flex justify-between items-center border-b pb-2">
        <h3 className="text-lg font-semibold text-gray-800">Langues</h3>
        <button
          onClick={handleAdd}
          className="p-1 bg-primary-500 text-white rounded-full hover:bg-primary-600 transition-colors"
        >
          <Plus size={20} />
        </button>
      </div>

      <div className="space-y-3">
        {languages.map((lang) => (
          <div key={lang.id} className="flex gap-4 items-center">
            <input
              type="text"
              value={lang.name}
              onChange={(e) => handleUpdate(lang.id, { name: e.target.value })}
              placeholder="Français, Anglais..."
              className="flex-1 rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm border p-2"
            />
            <input
              type="text"
              value={lang.level}
              onChange={(e) => handleUpdate(lang.id, { level: e.target.value })}
              placeholder="Niveau (B2, Natif...)"
              className="w-40 rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm border p-2"
            />
            <button
              onClick={() => handleRemove(lang.id)}
              className="text-gray-400 hover:text-red-500 transition-colors"
            >
              <Trash2 size={18} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
