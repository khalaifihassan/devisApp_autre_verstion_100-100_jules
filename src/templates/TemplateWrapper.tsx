import React from 'react';
import type { CVData } from '../types/cv';

interface TemplateWrapperProps {
  cv: CVData;
  children: React.ReactNode;
}

export const TemplateWrapper: React.FC<TemplateWrapperProps> = ({ cv, children }) => {
  return (
    <div
      className="bg-white shadow-2xl mx-auto overflow-hidden"
      style={{
        width: '210mm',
        minHeight: '297mm',
        fontFamily: cv.theme.fontFamily === 'Serif' ? 'Merriweather, serif' :
                    cv.theme.fontFamily === 'Mono' ? 'Fira Code, monospace' :
                    'Inter, sans-serif'
      }}
      id="cv-template"
    >
      {children}
    </div>
  );
};
