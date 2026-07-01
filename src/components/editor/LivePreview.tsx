import React from 'react';
import { useCVStore } from '../../store/useCVStore';
import Moderne from '../../templates/Moderne';
import Professionnel from '../../templates/Professionnel';
import Minimaliste from '../../templates/Minimaliste';
import Creatif from '../../templates/Creatif';
import Etudiant from '../../templates/Etudiant';
import Tech from '../../templates/Tech';
import Classique from '../../templates/Classique';

export const LivePreview: React.FC = () => {
  const cv = useCVStore((state) => state.cv);

  const renderTemplate = () => {
    switch (cv.theme.templateId) {
      case 'moderne':
        return <Moderne data={cv} />;
      case 'professionnel':
        return <Professionnel data={cv} />;
      case 'minimaliste':
        return <Minimaliste data={cv} />;
      case 'creatif':
        return <Creatif data={cv} />;
      case 'etudiant':
        return <Etudiant data={cv} />;
      case 'tech':
        return <Tech data={cv} />;
      case 'classique':
        return <Classique data={cv} />;
      default:
        return <Moderne data={cv} />;
    }
  };

  return (
    <div className="bg-gray-200 p-8 min-h-screen overflow-auto flex justify-center items-start">
      <div className="transform scale-[0.6] lg:scale-[0.8] origin-top shadow-2xl">
        {renderTemplate()}
      </div>
    </div>
  );
};
