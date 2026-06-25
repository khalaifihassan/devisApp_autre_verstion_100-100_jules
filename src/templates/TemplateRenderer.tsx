import { useCVStore } from '../store/useCVStore';
import { Moderne } from './Moderne';
import { Professionnel } from './Professionnel';
import { Minimaliste } from './Minimaliste';
import { Creatif } from './Creatif';
import { Etudiant } from './Etudiant';
import { Tech } from './Tech';
import { Classique } from './Classique';

export const TemplateRenderer = () => {
  const { cv } = useCVStore();
  const templateId = cv.theme.templateId;

  switch (templateId) {
    case 'moderne':
      return <Moderne />;
    case 'professionnel':
      return <Professionnel />;
    case 'minimaliste':
      return <Minimaliste />;
    case 'creatif':
      return <Creatif />;
    case 'etudiant':
      return <Etudiant />;
    case 'tech':
      return <Tech />;
    case 'classique':
      return <Classique />;
    default:
      return <Moderne />;
  }
};
