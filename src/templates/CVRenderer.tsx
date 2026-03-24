import React from 'react';
import type { CVData } from '../types/cv';
import Moderne from './Moderne';
import Professionnel from './Professionnel';
import Minimaliste from './Minimaliste';
import Creatif from './Creatif';
import Etudiant from './Etudiant';
import Tech from './Tech';
import Classique from './Classique';

interface CVRendererProps {
  data: CVData;
  templateId: string;
}

const CVRenderer: React.FC<CVRendererProps> = ({ data, templateId }) => {
  const renderTemplate = () => {
    switch (templateId) {
      case 'moderne':
        return <Moderne data={data} />;
      case 'professionnel':
        return <Professionnel data={data} />;
      case 'minimaliste':
        return <Minimaliste data={data} />;
      case 'creatif':
        return <Creatif data={data} />;
      case 'etudiant':
        return <Etudiant data={data} />;
      case 'tech':
        return <Tech data={data} />;
      case 'classique':
        return <Classique data={data} />;
      default:
        return <Moderne data={data} />;
    }
  };

  return (
    <div id="cv-preview-container" className="bg-white shadow-lg mx-auto w-full aspect-[1/1.414] overflow-hidden">
      {renderTemplate()}
    </div>
  );
};

export default CVRenderer;
