import { useCVStore } from '../store/useCVStore';

interface TemplateWrapperProps {
  children: React.ReactNode;
}

export const TemplateWrapper: React.FC<TemplateWrapperProps> = ({ children }) => {
  const { cv } = useCVStore();

  const fontFamilies = {
    sans: "'Inter', sans-serif",
    serif: "'Merriweather', serif",
    mono: "'Fira Code', monospace",
  };

  return (
    <div
      id="cv-preview"
      className="a4-page relative"
      style={{
        fontFamily: fontFamilies[cv.theme.fontFamily],
        color: '#334155'
      }}
    >
      {children}

      <style>{`
        .a4-page h1, .a4-page h2, .a4-page h3 {
          color: ${cv.theme.primaryColor};
        }
        .section-title {
          border-bottom: 2px solid ${cv.theme.primaryColor};
          padding-bottom: 4px;
          margin-bottom: 12px;
          text-transform: uppercase;
          font-weight: bold;
          font-size: 0.875rem;
          letter-spacing: 0.05em;
        }
      `}</style>
    </div>
  );
};
