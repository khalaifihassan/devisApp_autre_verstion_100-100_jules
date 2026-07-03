import React from 'react';
import { useTranslation } from 'react-i18next';
import { CVData } from '../types/cv';

interface TemplateWrapperProps {
  cv: CVData;
  children: React.ReactNode;
}

const TemplateWrapper: React.FC<TemplateWrapperProps> = ({ cv, children }) => {
  const fontClass = {
    Inter: 'font-sans',
    Merriweather: 'font-serif',
    'Fira Code': 'font-mono',
  }[cv.theme.fontFamily];

  return (
    <div
      id="cv-template"
      className={`bg-white shadow-lg mx-auto ${fontClass}`}
      style={{
        width: '210mm',
        minHeight: '297mm',
        padding: '0',
        boxSizing: 'border-box',
        color: '#333',
      }}
    >
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Merriweather:wght@400;700&family=Fira+Code:wght@400;500&display=swap');

          #cv-template h1, #cv-template h2, #cv-template h3 {
            color: ${cv.theme.primaryColor};
          }

          #cv-template .section-title {
            border-bottom: 2px solid ${cv.theme.primaryColor};
            margin-bottom: 1rem;
            padding-bottom: 0.25rem;
            text-transform: uppercase;
            font-weight: bold;
            font-size: 1.1rem;
          }
        `}
      </style>
      {children}
    </div>
  );
};

export default TemplateWrapper;
