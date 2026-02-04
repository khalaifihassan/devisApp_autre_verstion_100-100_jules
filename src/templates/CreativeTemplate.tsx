import React from 'react';
import type { TemplateProps } from './ModernTemplate';

export const CreativeTemplate: React.FC<TemplateProps> = ({ data, color, font }) => {
  return (
    <div style={{ fontFamily: font }} className="bg-white min-h-[1122px] w-[794px] shadow-lg mx-auto flex">
      <div className="w-1/3 p-8 text-white" style={{ backgroundColor: color }}>
        <div className="w-32 h-32 bg-white/20 rounded-full mx-auto mb-8 flex items-center justify-center overflow-hidden">
          {data.personalInfo.photoUrl ? <img src={data.personalInfo.photoUrl} alt="Profile" className="w-full h-full object-cover" /> : <span className="text-4xl font-bold">{data.personalInfo.firstName[0]}</span>}
        </div>

        <section className="mb-8">
          <h2 className="text-xs font-bold uppercase tracking-widest border-b border-white/30 mb-4 pb-2">Contact</h2>
          <ul className="text-xs space-y-3">
            <li className="flex flex-col"><span className="opacity-70">Email</span>{data.personalInfo.email}</li>
            <li className="flex flex-col"><span className="opacity-70">Téléphone</span>{data.personalInfo.phone}</li>
            <li className="flex flex-col"><span className="opacity-70">Adresse</span>{data.personalInfo.city}</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-xs font-bold uppercase tracking-widest border-b border-white/30 mb-4 pb-2">Compétences</h2>
          <div className="space-y-3">
            {data.skills.map(s => (
              <div key={s.id}>
                <div className="text-[10px] mb-1">{s.name}</div>
                <div className="h-1 bg-white/20 rounded">
                  <div className="h-full bg-white rounded" style={{ width: `${(s.level / 5) * 100}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <div className="w-2/3 p-10">
        <header className="mb-10">
          <h1 className="text-5xl font-black text-gray-900 leading-tight">{data.personalInfo.firstName}<br/><span style={{ color }}>{data.personalInfo.lastName}</span></h1>
          <p className="text-xl font-medium text-gray-500 mt-2 uppercase tracking-widest">{data.personalInfo.jobTitle}</p>
        </header>

        <section className="mb-10">
          <h2 className="text-lg font-bold uppercase tracking-tight mb-4 inline-block border-b-2" style={{ borderColor: color }}>À propos de moi</h2>
          <p className="text-sm text-gray-600 leading-relaxed italic">{data.personalInfo.summary}</p>
        </section>

        <section>
          <h2 className="text-lg font-bold uppercase tracking-tight mb-6 inline-block border-b-2" style={{ borderColor: color }}>Parcours</h2>
          <div className="space-y-8 relative before:absolute before:left-2 before:top-2 before:bottom-0 before:w-0.5 before:bg-gray-100">
            {data.experiences.map(exp => (
              <div key={exp.id} className="pl-8 relative">
                <div className="absolute left-0 top-1.5 w-4 h-4 rounded-full border-2 bg-white" style={{ borderColor: color }}></div>
                <h3 className="font-bold text-gray-900">{exp.position}</h3>
                <p className="text-xs font-medium uppercase tracking-wide opacity-60 mb-2">{exp.company} | {exp.startDate} - {exp.endDate}</p>
                <p className="text-sm text-gray-600">{exp.description}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
