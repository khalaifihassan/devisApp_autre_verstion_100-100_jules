import React from 'react';
import type { CVData } from '../types/cv';

interface TemplateWrapperProps {
  data: CVData;
  children: React.ReactNode;
}

export const TemplateWrapper: React.FC<TemplateWrapperProps> = ({ data, children }) => {
  const { fontFamily } = data.theme;

  const getFontFamily = () => {
    switch (fontFamily) {
      case 'Merriweather':
        return "'Merriweather', serif";
      case 'Fira Code':
        return "'Fira Code', monospace";
      default:
        return "'Inter', sans-serif";
    }
  };

  return (
    <div
      id="cv-preview"
      className="a4-page shadow-2xl overflow-hidden"
      style={{ fontFamily: getFontFamily() }}
    >
      {children}
    </div>
  );
};
