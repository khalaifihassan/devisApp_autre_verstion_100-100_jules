import React from 'react';
import { useCVStore } from '../store/useCVStore';

interface TemplateWrapperProps {
  children: React.ReactNode;
}

const TemplateWrapper: React.FC<TemplateWrapperProps> = ({ children }) => {
  const { cvData } = useCVStore();
  const { theme } = cvData;

  const fontClass = {
    sans: 'font-sans',
    serif: 'font-serif',
    mono: 'font-mono',
  }[theme.fontFamily];

  const sizeClass = {
    small: 'text-sm',
    medium: 'text-base',
    large: 'text-lg',
  }[theme.fontSize];

  return (
    <div
      id="cv-preview-container"
      className={`a4-page relative overflow-hidden bg-white shadow-lg ${fontClass} ${sizeClass}`}
      style={{ minWidth: '210mm', minHeight: '297mm' }}
    >
      {children}
    </div>
  );
};

export default TemplateWrapper;
