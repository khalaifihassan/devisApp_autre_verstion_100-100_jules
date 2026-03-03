import { ModernTemplate } from './Modern';
import { ProfessionalTemplate } from './Professional';
import { MinimalistTemplate } from './Minimalist';
import { CreativeTemplate } from './Creative';
import { StudentTemplate } from './Student';
import { TechTemplate } from './Tech';
import { ClassicTemplate } from './Classic';

export const templates = [
  { id: 'modern', name: 'Moderne', component: ModernTemplate },
  { id: 'professional', name: 'Professionnel', component: ProfessionalTemplate },
  { id: 'minimalist', name: 'Minimaliste', component: MinimalistTemplate },
  { id: 'creative', name: 'Créatif', component: CreativeTemplate },
  { id: 'student', name: 'Étudiant', component: StudentTemplate },
  { id: 'tech', name: 'Tech', component: TechTemplate },
  { id: 'classic', name: 'Classique', component: ClassicTemplate },
];

export const getTemplate = (id: string) => {
  return templates.find(t => t.id === id)?.component || ModernTemplate;
};
