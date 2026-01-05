// src/pages/CVEditorPage.tsx
import React, { useRef } from 'react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { CvForm } from '../components/cv/CvForm';
import { CvPreview } from '../components/cv/CvPreview';
import { useCvStore } from '../store/cvStore';
import { useAuthStore } from '../store/authStore';
import { saveCv } from '../services/cvService';
import { signOutUser } from '../services/authService';
import { LoginPage } from './LoginPage';
import { SignUpPage } from './SignUpPage';

const GuestOverlay = () => (
  <div className="absolute inset-0 bg-black bg-opacity-50 flex flex-col items-center justify-center z-10 p-4">
    <div className="bg-white p-8 rounded-lg shadow-2xl max-w-4xl w-full">
      <h2 className="text-2xl font-bold text-center mb-4">Create an Account to Save & Export</h2>
      <p className="text-center text-gray-600 mb-6">Join now to save your progress and unlock all features!</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <LoginPage />
        <SignUpPage />
      </div>
    </div>
  </div>
);

export const CVEditorPage = () => {
  const { user } = useAuthStore();
  const { cv, setCvId, isSaving, lastSaved, setSavingState } = useCvStore();
  const previewRef = useRef<HTMLDivElement>(null);

  const handleSave = async () => {
    if (!user) return alert("Please sign in to save your CV.");
    setSavingState(true);
    try {
      const savedId = await saveCv(cv);
      if (savedId) setCvId(savedId);
      setSavingState(false, new Date());
    } catch (error) {
      console.error("Failed to save CV", error);
      setSavingState(false);
    }
  };

  const handleExportPdf = () => {
    if (!user) return alert("Please sign in to export your CV.");
    if (!previewRef.current) return;
    html2canvas(previewRef.current, { scale: 2 }).then((canvas) => {
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({ orientation: 'portrait', unit: 'pt', format: 'a4' });
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save(`${cv.title.replace(/ /g, '_') || 'cv'}.pdf`);
    });
  };

  return (
    <div className="relative grid grid-cols-1 md:grid-cols-2 h-screen">
      {!user && <GuestOverlay />}

      {/* Left side: The Form */}
      <div className="p-8 overflow-y-auto bg-gray-50">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold">CV Editor</h1>
          <div className="flex items-center space-x-4">
            {user ? (
              <>
                <button
                  onClick={handleExportPdf}
                  className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded"
                >
                  Export PDF
                </button>
                <div>
                  <button
                    onClick={handleSave}
                    disabled={isSaving}
                    className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded disabled:bg-blue-300"
                  >
                    {isSaving ? 'Saving...' : 'Save CV'}
                  </button>
                  {lastSaved && (
                    <p className="text-xs text-gray-500 mt-1">
                      Last saved: {lastSaved.toLocaleTimeString()}
                    </p>
                  )}
                </div>
                <button onClick={signOutUser} className="text-sm text-gray-600 hover:underline">Sign Out</button>
              </>
            ) : (
              <p className="text-sm text-gray-600">Sign up to save & export</p>
            )}
          </div>
        </div>
        <CvForm />
      </div>

      {/* Right side: The Live Preview */}
      <div className="p-8 bg-gray-100 overflow-y-auto">
        <h2 className="text-2xl font-bold mb-6">Live Preview</h2>
        <div ref={previewRef}>
          <CvPreview />
        </div>
      </div>
    </div>
  );
};
