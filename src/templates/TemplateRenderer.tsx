import React from 'react';
import type { CVData } from '../types/cv';
import { TemplateWrapper } from './TemplateWrapper';
import { Moderne } from './Moderne';
import { Professionnel } from './Professionnel';
import { Minimaliste } from './Minimaliste';
import { Creatif } from './Creatif';
import { Etudiant } from './Etudiant';
import { Tech } from './Tech';
import { Classique } from './Classique';

const components: Record<string, React.FC<{ cv: CVData }>> = {
  moderne: Moderne,
  professionnel: Professionnel,
  minimaliste: Minimaliste,
  creatif: Creatif,
  etudiant: Etudiant,
  tech: Tech,
  classique: Classique,
};

export const TemplateRenderer: React.FC<{ cv: CVData }> = ({ cv }) => {
  const SelectedTemplate = components[cv.theme.templateId] || Moderne;

  return (
    <TemplateWrapper cv={cv}>
      <SelectedTemplate cv={cv} />
    </TemplateWrapper>
  );
};
