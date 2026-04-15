import React from 'react';
import type { CVData } from '../types/cv';

interface TemplateProps {
  data: CVData;
}

const TemplateWrapper: React.FC<{ children: React.ReactNode; data: CVData }> = ({ children, data }) => {
  const fontClass = {
    sans: 'font-sans',
    serif: 'font-serif',
    mono: 'font-mono',
  }[data.theme.fontFamily] || 'font-sans';

  return (
    <div
      id="cv-preview"
      className={`bg-white shadow-2xl mx-auto ${fontClass} text-slate-800`}
      style={{
        width: '210mm',
        minHeight: '297mm',
        padding: '0',
        boxSizing: 'border-box'
      }}
    >
      {children}
    </div>
  );
};

export default TemplateWrapper;
export type { TemplateProps };
