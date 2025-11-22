import React, { useState, useEffect } from 'react';
import { Conspiracy } from '../types';
import { fetchInDepthAnalysis } from '../services/geminiService';
import { languages, LanguageCode } from '../utils/translations';

interface ConspiracyDetailProps {
  conspiracy: Conspiracy;
  onBack: () => void;
  language: LanguageCode;
  uiText: {
    backButton: string;
    keyPoints: string;
    counterArguments: string;
    references: string;
    overview: string;
    inDepthAnalysis: string;
    loading: string;
  };
}

const BackIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
    </svg>
);

const ConspiracyDetail: React.FC<ConspiracyDetailProps> = ({ conspiracy, onBack, uiText, language }) => {
    const [view, setView] = useState<'overview' | 'inDepth'>('overview');
    const [inDepthContent, setInDepthContent] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (view === 'inDepth' && !inDepthContent && !isLoading) {
            const getInDepthAnalysis = async () => {
                setIsLoading(true);
                setError(null);
                try {
                    const fullLanguageName = languages[language];
                    const content = await fetchInDepthAnalysis(conspiracy.title, fullLanguageName);
                    setInDepthContent(content);
                } catch (err) {
                    setError(err instanceof Error ? err.message : 'Failed to load details.');
                } finally {
                    setIsLoading(false);
                }
            };
            getInDepthAnalysis();
        }
    }, [view, inDepthContent, conspiracy.title, language, isLoading]);

    return (
        <div className="animate-fade-in text-gray-200">
             <div className="flex justify-between items-center mb-6 flex-wrap gap-4">
                <button
                    onClick={onBack}
                    className="inline-flex items-center bg-gray-700 hover:bg-gray-600 text-white font-bold py-2 px-4 rounded-lg transition-colors"
                >
                   <BackIcon /> {uiText.backButton}
                </button>
                
                <div className="flex bg-gray-700 rounded-lg p-1">
                    <button
                        onClick={() => setView('overview')}
                        className={`px-4 py-2 text-sm font-semibold rounded-md transition-colors ${view === 'overview' ? 'bg-cyan-600 text-white' : 'text-gray-300 hover:bg-gray-600'}`}
                    >
                        {uiText.overview}
                    </button>
                    <button
                        onClick={() => setView('inDepth')}
                        className={`px-4 py-2 text-sm font-semibold rounded-md transition-colors ${view === 'inDepth' ? 'bg-cyan-600 text-white' : 'text-gray-300 hover:bg-gray-600'}`}
                    >
                        {uiText.inDepthAnalysis}
                    </button>
                </div>
            </div>

            <div className="bg-gray-800 border border-gray-700 rounded-lg p-6 md:p-8 mb-8">
                <h1 className="text-3xl md:text-4xl font-extrabold text-cyan-400 mb-4">{conspiracy.title}</h1>
                {view === 'overview' && (
                  <p className="text-gray-300 leading-relaxed">{conspiracy.summary}</p>
                )}
            </div>
            
            {view === 'overview' && (
                <>
                    <div className="grid md:grid-cols-2 gap-8 mb-8">
                        <div className="bg-gray-800 border border-gray-700 rounded-lg p-6">
                            <h2 className="text-2xl font-bold text-green-400 mb-4">{uiText.keyPoints}</h2>
                            <ul className="list-disc list-inside space-y-3 text-gray-300">
                                {conspiracy.keyPoints.map((point, index) => <li key={index}>{point}</li>)}
                            </ul>
                        </div>
                        <div className="bg-gray-800 border border-gray-700 rounded-lg p-6">
                            <h2 className="text-2xl font-bold text-red-400 mb-4">{uiText.counterArguments}</h2>
                            <ul className="list-disc list-inside space-y-3 text-gray-300">
                                {conspiracy.counterArguments.map((point, index) => <li key={index}>{point}</li>)}
                            </ul>
                        </div>
                    </div>

                    <div className="bg-gray-800 border border-gray-700 rounded-lg p-6">
                        <h2 className="text-2xl font-bold text-gray-300 mb-4">{uiText.references}</h2>
                        <ul className="space-y-2">
                            {conspiracy.references.map((ref, index) => (
                                <li key={index}>
                                    <a href={ref.url} target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:text-cyan-300 hover:underline transition-colors break-all">
                                        {ref.title}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </>
            )}

            {view === 'inDepth' && (
                <div className="bg-gray-800 border border-gray-700 rounded-lg p-6 md:p-8">
                    {isLoading && (
                        <div className="flex justify-center items-center my-10" role="status" aria-live="polite">
                            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-400"></div>
                            <p className="ml-4 text-lg text-gray-300">{uiText.loading}</p>
                        </div>
                    )}
                    {error && <p className="text-center text-red-400 bg-red-900/50 p-3 rounded-md" role="alert">{error}</p>}
                    {inDepthContent && (
                        <div className="prose prose-invert max-w-none text-gray-300 leading-relaxed" style={{whiteSpace: 'pre-wrap'}}>
                            {inDepthContent}
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default ConspiracyDetail;
