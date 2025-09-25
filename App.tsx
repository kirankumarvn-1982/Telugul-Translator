import React, { useState, useCallback, FC } from 'react';
import { translateText } from './services/geminiService';

const EXAMPLE_TELUGU_TEXT = "నేను సైతం ప్రపంచాగ్నికి సమిధనొక్కటి ఆహుతిచ్చాను!";

// --- SVG Icons --- //
const BrandIcon: FC = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-indigo-400">
    <path d="M12 2L2 7V17L12 22L22 17V7L12 2Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M2 7L12 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M12 22V12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M22 7L12 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M17 4.5L7 9.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const TranslateIcon: FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
  </svg>
);

const ClipboardIcon: FC<{ copied: boolean }> = ({ copied }) => (
  copied ? (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
  ) : (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
      <path strokeLinecap="round" strokeLinejoin="round" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
    </svg>
  )
);

const Loader: FC = () => (
    <div className="flex justify-center items-center h-full">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-indigo-400"></div>
    </div>
);

// --- UI Components --- //

const Header: FC = () => (
  <header className="text-center p-4 mb-4">
    <div className="flex items-center justify-center gap-3 mb-2">
      <BrandIcon />
      <h1 className="text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">
        Telugu Literature Translator
      </h1>
    </div>
    <p className="text-slate-400 text-md max-w-2xl mx-auto">
      Translate profound Telugu literary works into English, preserving their original nuance and cultural context with AI.
    </p>
  </header>
);

interface TextAreaInputProps {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  onClear: () => void;
  onExample: () => void;
  placeholder: string;
  label: string;
}

const TextAreaInput: FC<TextAreaInputProps> = ({ value, onChange, onClear, onExample, placeholder, label }) => (
  <div className="relative">
    <label htmlFor="telugu-input" className="absolute -top-3 left-3 bg-slate-800 px-1 text-sm text-indigo-400 font-medium">{label}</label>
    <textarea
      id="telugu-input"
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className="font-telugu text-lg w-full h-64 p-4 bg-slate-900/50 text-slate-200 border-2 border-slate-700 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all duration-300 resize-none"
    />
     <div className="absolute bottom-3 right-3 flex items-center gap-2">
       <button onClick={onExample} className="text-xs px-2 py-1 bg-slate-700 hover:bg-slate-600 rounded-md text-slate-300 transition-colors">
            Example
       </button>
       <button onClick={onClear} className="text-xs px-2 py-1 bg-slate-700 hover:bg-slate-600 rounded-md text-slate-300 transition-colors">
            Clear
       </button>
    </div>
  </div>
);

interface TranslationOutputProps {
  isLoading: boolean;
  error: string | null;
  translation: string;
  onCopy: () => void;
  isCopied: boolean;
}

const TranslationOutput: FC<TranslationOutputProps> = ({ isLoading, error, translation, onCopy, isCopied }) => (
  <div className="relative">
    <label className="absolute -top-3 left-3 bg-slate-800 px-1 text-sm text-purple-400 font-medium">English Translation</label>
    <div className="w-full h-64 p-4 bg-slate-900/50 text-slate-300 border-2 border-slate-700 rounded-lg overflow-y-auto">
       {(!isLoading && !error && translation) && (
        <div className="absolute top-2 right-2 flex items-center gap-2 z-10">
            <button
              onClick={onCopy}
              className="p-2 bg-slate-700 hover:bg-slate-600 rounded-lg text-slate-300 transition-all duration-200"
              aria-label={isCopied ? "Copied" : "Copy translation to clipboard"}
              title={isCopied ? "Copied!" : "Copy"}
            >
              <ClipboardIcon copied={isCopied} />
            </button>
        </div>
      )}
      {isLoading ? <Loader /> : error ? (
        <div className="text-red-400 flex flex-col items-center justify-center h-full">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 mb-2" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
            <p className="font-semibold">Translation Error</p>
            <p className="text-sm text-center">{error}</p>
        </div>
      ) : translation ? (
        <p className="whitespace-pre-wrap text-lg leading-relaxed pr-12">{translation}</p>
      ) : (
        <div className="text-slate-500 flex items-center justify-center h-full">
          <p>Your translation will appear here...</p>
        </div>
      )}
    </div>
  </div>
);

const Footer: FC = () => (
    <footer className="text-center p-4 mt-8">
        <p className="text-sm text-slate-500">Powered by Gemini AI</p>
    </footer>
);

export default function App() {
  const [teluguText, setTeluguText] = useState<string>('');
  const [englishText, setEnglishText] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [isCopied, setIsCopied] = useState<boolean>(false);

  const handleTranslate = useCallback(async () => {
    if (!teluguText.trim() || isLoading) return;

    setIsLoading(true);
    setError(null);
    setEnglishText('');
    setIsCopied(false);

    try {
      const translation = await translateText(teluguText);
      setEnglishText(translation);
    } catch (e: unknown) {
      if (e instanceof Error) {
        setError(e.message);
      } else {
        setError("An unknown error occurred.");
      }
    } finally {
      setIsLoading(false);
    }
  }, [teluguText, isLoading]);
  
  const handleClear = () => {
      setTeluguText('');
      setEnglishText('');
      setIsCopied(false);
  };

  const handleCopy = useCallback(() => {
    if (englishText) {
        navigator.clipboard.writeText(englishText).then(() => {
            setIsCopied(true);
            setTimeout(() => setIsCopied(false), 2000);
        }).catch(err => {
            console.error('Failed to copy text: ', err);
        });
    }
  }, [englishText]);

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col items-center justify-center p-4 selection:bg-indigo-500 selection:text-white">
        <div className="w-full max-w-4xl mx-auto">
            <Header />
            <main className="mt-6 p-6 bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl shadow-2xl shadow-slate-900/50">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                    <TextAreaInput
                        value={teluguText}
                        onChange={(e) => setTeluguText(e.target.value)}
                        onClear={handleClear}
                        onExample={() => setTeluguText(EXAMPLE_TELUGU_TEXT)}
                        placeholder="దయచేసి మీ తెలుగు సాహిత్యాన్ని ఇక్కడ నమోదు చేయండి..."
                        label="Telugu Source"
                    />
                    <TranslationOutput
                        isLoading={isLoading}
                        error={error}
                        translation={englishText}
                        onCopy={handleCopy}
                        isCopied={isCopied}
                    />
                </div>
                <div className="mt-6 text-center">
                    <button
                        onClick={handleTranslate}
                        disabled={isLoading || !teluguText.trim()}
                        className="inline-flex items-center justify-center gap-2 px-8 py-3 bg-indigo-600 text-white font-semibold rounded-lg shadow-lg hover:bg-indigo-700 disabled:bg-slate-600 disabled:cursor-not-allowed transform hover:scale-105 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-indigo-500"
                    >
                        {isLoading ? (
                            <>
                                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                                <span>Translating...</span>
                            </>
                        ) : (
                            <>
                                <TranslateIcon />
                                <span>Translate</span>
                            </>
                        )}
                    </button>
                </div>
            </main>
            <Footer />
        </div>
    </div>
  );
}
