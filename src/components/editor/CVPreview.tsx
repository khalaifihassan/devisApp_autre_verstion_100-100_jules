import React from 'react';
import { useCVStore } from '../../store/useCVStore';
import { Moderne } from '../../templates/Moderne';
import { Professionnel } from '../../templates/Professionnel';
import { Minimaliste } from '../../templates/Minimaliste';
import { Creatif } from '../../templates/Creatif';
import { Etudiant } from '../../templates/Etudiant';
import { Tech } from '../../templates/Tech';
import { Classique } from '../../templates/Classique';

export const CVPreview: React.FC = () => {
  const { cvData } = useCVStore();

  const renderTemplate = () => {
    switch (cvData.templateId) {
      case 'modern': return <Moderne data={cvData} />;
      case 'professional': return <Professionnel data={cvData} />;
      case 'minimal': return <Minimaliste data={cvData} />;
      case 'creative': return <Creatif data={cvData} />;
      case 'student': return <Etudiant data={cvData} />;
      case 'tech': return <Tech data={cvData} />;
      case 'classic': return <Classique data={cvData} />;
      default: return <Moderne data={cvData} />;
    }
  };

  return (
    <div className="flex-1 bg-gray-200 p-8 overflow-auto flex justify-center items-start min-h-screen">
      <div className="transform scale-[0.6] origin-top md:scale-[0.8] lg:scale-[0.9] xl:scale-100">
        {renderTemplate()}
      </div>
    </div>
  );
};
