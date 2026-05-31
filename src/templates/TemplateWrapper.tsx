import React from 'react';

interface TemplateWrapperProps {
  children: React.ReactNode;
  fontFamily?: 'sans' | 'serif' | 'mono';
}

const TemplateWrapper: React.FC<TemplateWrapperProps> = ({ children, fontFamily = 'sans' }) => {
  const fontClass = {
    sans: 'font-sans',
    serif: 'font-serif',
    mono: 'font-mono',
  }[fontFamily];

  return (
    <div id="cv-preview" className={`a4-page overflow-hidden ${fontClass} text-gray-800`}>
      {children}
    </div>
  );
};

export default TemplateWrapper;
