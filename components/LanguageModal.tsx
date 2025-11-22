
import React, { useState } from 'react';
import { languages, LanguageCode, getUIText } from '../utils/translations';

interface LanguageModalProps {
  onSelectLanguage: (lang: LanguageCode) => void;
}

const LanguageModal: React.FC<LanguageModalProps> = ({ onSelectLanguage }) => {
  const [selectedLang, setSelectedLang] = useState<LanguageCode>('en');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSelectLanguage(selectedLang);
  };

  return (
    <div className="fixed inset-0 bg-gray-900 bg-opacity-80 flex justify-center items-center z-50">
      <div className="bg-gray-800 border border-gray-700 rounded-lg p-8 w-full max-w-md text-center animate-fade-in">
        <h2 className="text-2xl font-bold text-cyan-400 mb-6">
          {getUIText(selectedLang, 'selectLanguage')}
        </h2>
        <form onSubmit={handleSubmit}>
          <select
            value={selectedLang}
            onChange={(e) => setSelectedLang(e.target.value as LanguageCode)}
            className="w-full p-3 bg-gray-700 border border-gray-600 rounded-lg text-white mb-6 focus:ring-cyan-500 focus:border-cyan-500"
            aria-label="Select Language"
          >
            {Object.entries(languages).map(([code, name]) => (
              <option key={code} value={code}>{name}</option>
            ))}
          </select>
          <button
            type="submit"
            className="w-full bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-3 px-4 rounded-lg transition-colors"
          >
            {getUIText(selectedLang, 'continue')}
          </button>
        </form>
      </div>
    </div>
  );
};

export default LanguageModal;
