import React, { useState, FormEvent } from 'react';
import { Conspiracy } from './types';
import { fetchConspiracyDetails } from './services/geminiService';
import ConspiracyCard from './components/ConspiracyCard';
import ConspiracyDetail from './components/ConspiracyDetail';
import LanguageModal from './components/LanguageModal';
import { getUIText, LanguageCode, languages } from './utils/translations';

const SearchIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
    </svg>
);

const initialTopics = [
    'Moon Landing Hoax',
    'Flat Earth Theory',
    'Area 51 and Aliens',
];

function App() {
    const [searchTerm, setSearchTerm] = useState('');
    const [conspiracies, setConspiracies] = useState<Conspiracy[]>([]);
    const [selectedConspiracy, setSelectedConspiracy] = useState<Conspiracy | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [language, setLanguage] = useState<LanguageCode | null>(null);

    const handleSelectLanguage = async (lang: LanguageCode) => {
        setLanguage(lang);
        setIsLoading(true);
        setError(null);
        setConspiracies([]); // Clear previous conspiracies
        try {
            const promises = initialTopics.map(topic => fetchConspiracyDetails(topic, languages[lang]));
            const results = await Promise.all(promises);
            const initialData = results.map((details, index) => ({
                ...details,
                id: initialTopics[index].toLowerCase().replace(/\s+/g, '-'),
            }));
            setConspiracies(initialData);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to load initial theories. Please refresh.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleSearch = async (e: FormEvent) => {
        e.preventDefault();
        if (!searchTerm.trim() || !language) return;

        const existing = conspiracies.find(c => c.title.toLowerCase() === searchTerm.toLowerCase());
        if (existing) {
            setSelectedConspiracy(existing);
            return;
        }

        setIsLoading(true);
        setError(null);
        try {
            const details = await fetchConspiracyDetails(searchTerm, languages[language]);
            const newConspiracy: Conspiracy = {
                ...details,
                id: searchTerm.toLowerCase().replace(/\s+/g, '-'),
            };
            setConspiracies(prev => [newConspiracy, ...prev]);
            setSelectedConspiracy(newConspiracy);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'An unknown error occurred.');
        } finally {
            setIsLoading(false);
            setSearchTerm('');
        }
    };
    
    const handleSelect = (id: string) => {
        const conspiracy = conspiracies.find(c => c.id === id);
        if (conspiracy) {
            setSelectedConspiracy(conspiracy);
        }
    };

    const handleBack = () => {
        setSelectedConspiracy(null);
        setError(null);
    };

    if (!language) {
        return <LanguageModal onSelectLanguage={handleSelectLanguage} />;
    }
    
    const detailUIText = {
      backButton: getUIText(language, 'backButton'),
      keyPoints: getUIText(language, 'keyPoints'),
      counterArguments: getUIText(language, 'counterArguments'),
      references: getUIText(language, 'references'),
      overview: getUIText(language, 'overview'),
      inDepthAnalysis: getUIText(language, 'inDepthAnalysis'),
      loading: getUIText(language, 'loadingMessage'),
    };

    return (
        <div className="bg-gray-900 min-h-screen text-white font-sans">
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <header className="text-center mb-12">
                    <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
                        <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-teal-500">
                            {getUIText(language, 'appName')}
                        </span>
                    </h1>
                    <p className="mt-4 text-lg text-gray-400">
                        {getUIText(language, 'exploreHeader')}
                    </p>
                </header>

                {selectedConspiracy ? (
                    <ConspiracyDetail conspiracy={selectedConspiracy} onBack={handleBack} uiText={detailUIText} language={language} />
                ) : (
                    <>
                        <form onSubmit={handleSearch} className="relative max-w-2xl mx-auto mb-12">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <SearchIcon />
                            </div>
                            <input
                                type="text"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                placeholder={getUIText(language, 'searchPlaceholder')}
                                className="w-full pl-10 pr-4 py-3 bg-gray-800 border-2 border-gray-700 rounded-lg text-white focus:ring-cyan-500 focus:border-cyan-500 transition-colors"
                                aria-label="Search for a conspiracy"
                            />
                            <button type="submit" className="absolute inset-y-0 right-0 px-4 m-1 bg-cyan-600 hover:bg-cyan-500 text-white font-semibold rounded-md transition-colors">
                                {getUIText(language, 'searchButton')}
                            </button>
                        </form>
                        
                        {isLoading && (
                            <div className="flex justify-center items-center my-10" role="status" aria-live="polite">
                                <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-cyan-400"></div>
                                <p className="ml-4 text-lg text-gray-300">{getUIText(language, 'loadingMessage')}</p>
                            </div>
                        )}
                        
                        {error && <p className="text-center text-red-400 bg-red-900/50 p-3 rounded-md max-w-2xl mx-auto" role="alert">{error}</p>}

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {conspiracies.map(conspiracy => (
                                <ConspiracyCard key={conspiracy.id} conspiracy={conspiracy} onSelect={handleSelect} />
                            ))}
                        </div>
                    </>
                )}
            </main>
        </div>
    );
}

export default App;
