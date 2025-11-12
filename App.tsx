import React, { useState, useCallback } from 'react';
import { InputForm } from './components/InputForm';
import { AnalysisResult } from './components/AnalysisResult';
import { analyzeResume } from './services/geminiService';
import { AnalysisResponse, ExperienceLevel } from './types';
import { EXPERIENCE_LEVELS } from './constants';

function App() {
  const [resume, setResume] = useState<string>('');
  const [jobDescription, setJobDescription] = useState<string>('');
  const [experienceLevel, setExperienceLevel] = useState<ExperienceLevel>(EXPERIENCE_LEVELS[0].value);
  const [analysis, setAnalysis] = useState<AnalysisResponse | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = useCallback(async () => {
    if (!resume || !jobDescription) {
      setError('Please provide both a resume and a job description.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setAnalysis(null);

    try {
      const result = await analyzeResume(resume, jobDescription, experienceLevel);
      setAnalysis(result);
    } catch (err) {
      console.error('Error analyzing resume:', err);
      setError('An error occurred while analyzing. Please check your API key and try again.');
    } finally {
      setIsLoading(false);
    }
  }, [resume, jobDescription, experienceLevel]);

  return (
    <div className="min-h-screen bg-neutral-900 text-neutral-100 font-sans">
      <header className="bg-neutral-800/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <h1 className="text-2xl sm:text-3xl font-bold text-center bg-gradient-to-r from-brand-primary to-brand-secondary text-transparent bg-clip-text">
            AI Resume Fit & ATS Compliance Analyzer
          </h1>
          <p className="text-center text-neutral-400 mt-1 text-sm sm:text-base">
            Optimize Your Resume for Success with Gemini
          </p>
        </div>
      </header>

      <main className="container mx-auto p-4 sm:p-6 lg:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          <InputForm
            resume={resume}
            setResume={setResume}
            jobDescription={jobDescription}
            setJobDescription={setJobDescription}
            experienceLevel={experienceLevel}
            setExperienceLevel={setExperienceLevel}
            onAnalyze={handleAnalyze}
            isLoading={isLoading}
          />
          <div className="lg:sticky top-24">
            <AnalysisResult
              analysis={analysis}
              isLoading={isLoading}
              error={error}
              experienceLevel={experienceLevel}
            />
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
