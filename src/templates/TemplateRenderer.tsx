import React from 'react';
import type { CVData } from '../types/cv';
import TemplateWrapper from './TemplateWrapper';
import Moderne from './Moderne';
import Professionnel from './Professionnel';
import Minimaliste from './Minimaliste';
import Creatif from './Creatif';
import Etudiant from './Etudiant';
import Tech from './Tech';
import Classique from './Classique';

interface TemplateRendererProps {
  data: CVData;
}

const TemplateRenderer: React.FC<TemplateRendererProps> = ({ data }) => {
  const renderTemplate = () => {
    switch (data.theme.templateId) {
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
    <TemplateWrapper fontFamily={data.theme.fontFamily}>
      {renderTemplate()}
    </TemplateWrapper>
  );
};

export default TemplateRenderer;
