import React from 'react';
import { useTranslation } from 'react-i18next';

interface TemplateWrapperProps {
  children: React.ReactNode;
}

const TemplateWrapper: React.FC<TemplateWrapperProps> = ({ children }) => {
  return (
    <div
      id="cv-template"
      className="bg-white mx-auto shadow-2xl overflow-hidden"
      style={{
        width: '210mm',
        minHeight: '297mm',
        padding: '0',
        boxSizing: 'border-box'
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Merriweather:wght@400;700&family=Fira+Code:wght@400;500&display=swap');

        #cv-template h1, #cv-template h2, #cv-template h3 {
          margin-top: 0;
        }
      `}</style>
      {children}
    </div>
  );
};

export default TemplateWrapper;
