import React from 'react';
import { useCVStore } from '../store/useCVStore';

interface TemplateWrapperProps {
  children: React.ReactNode;
  className?: string;
}

export const TemplateWrapper: React.FC<TemplateWrapperProps> = ({ children, className = '' }) => {
  const { cvData } = useCVStore();
  const { fontFamily } = cvData.theme;

  const fontClasses = {
    sans: 'font-sans',
    serif: 'font-serif',
    mono: 'font-mono'
  };

  return (
    <div
      className={`bg-white shadow-2xl mx-auto overflow-hidden text-gray-900 ${fontClasses[fontFamily]} ${className}`}
      style={{
        width: '210mm',
        height: '297mm',
        padding: '0',
        boxSizing: 'border-box'
      }}
      id="cv-template-container"
    >
      {children}
    </div>
  );
};
