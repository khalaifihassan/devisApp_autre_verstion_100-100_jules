import { useCVStore } from '../../store/useCVStore';

const templates = [
  { id: 'moderne', name: 'Moderne', color: '#0ea5e9' },
  { id: 'professionnel', name: 'Professionnel', color: '#1e293b' },
  { id: 'minimaliste', name: 'Minimaliste', color: '#71717a' },
  { id: 'creatif', name: 'Créatif', color: '#ec4899' },
  { id: 'etudiant', name: 'Étudiant', color: '#10b981' },
  { id: 'tech', name: 'Tech', color: '#6366f1' },
  { id: 'classique', name: 'Classique', color: '#4b5563' },
];

const fonts = [
  { id: 'sans', name: 'Sans Serif (Inter)' },
  { id: 'serif', name: 'Serif (Merriweather)' },
  { id: 'mono', name: 'Monospace (Fira Code)' },
];

export const ThemeSelector = () => {
  const { cv, updateTheme } = useCVStore();

  return (
    <div className="space-y-8">
      <section>
        <h2 className="text-xl font-bold text-gray-900 mb-4">Choisir un modèle</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {templates.map((t) => (
            <button
              key={t.id}
              onClick={() => updateTheme({ templateId: t.id, primaryColor: t.color })}
              className={`p-4 rounded-lg border-2 transition-all text-left ${
                cv.theme.templateId === t.id ? 'border-primary-600 bg-primary-50' : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="w-full aspect-[3/4] bg-gray-100 rounded mb-2 overflow-hidden flex items-center justify-center text-xs text-gray-400 italic">
                Aperçu {t.name}
              </div>
              <span className="font-medium text-gray-900">{t.name}</span>
            </button>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-xl font-bold text-gray-900 mb-4">Personnalisation</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Couleur principale</label>
            <div className="flex flex-wrap gap-2">
              {['#0ea5e9', '#1e293b', '#ef4444', '#10b981', '#f59e0b', '#6366f1', '#ec4899'].map((c) => (
                <button
                  key={c}
                  onClick={() => updateTheme({ primaryColor: c })}
                  className={`w-8 h-8 rounded-full border-2 ${cv.theme.primaryColor === c ? 'border-gray-900' : 'border-transparent'}`}
                  style={{ backgroundColor: c }}
                />
              ))}
              <input
                type="color"
                value={cv.theme.primaryColor}
                onChange={(e) => updateTheme({ primaryColor: e.target.value })}
                className="w-8 h-8 rounded-full overflow-hidden border-none cursor-pointer"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Police de caractères</label>
            <select
              className="w-full p-2 border border-gray-300 rounded-md"
              value={cv.theme.fontFamily}
              onChange={(e) => updateTheme({ fontFamily: e.target.value as any })}
            >
              {fonts.map(f => (
                <option key={f.id} value={f.id}>{f.name}</option>
              ))}
            </select>
          </div>
        </div>
      </section>
    </div>
  );
};
