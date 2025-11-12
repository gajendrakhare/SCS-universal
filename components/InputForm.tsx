import React from 'react';
import { EXPERIENCE_LEVELS } from '../constants';
import { ExperienceLevel } from '../types';

interface InputFormProps {
  resume: string;
  setResume: (value: string) => void;
  jobDescription: string;
  setJobDescription: (value: string) => void;
  experienceLevel: ExperienceLevel;
  setExperienceLevel: (value: ExperienceLevel) => void;
  onAnalyze: () => void;
  isLoading: boolean;
}

export const InputForm: React.FC<InputFormProps> = ({
  resume,
  setResume,
  jobDescription,
  setJobDescription,
  experienceLevel,
  setExperienceLevel,
  onAnalyze,
  isLoading,
}) => {
  return (
    <div className="bg-neutral-800 p-6 rounded-lg shadow-lg space-y-6">
      <div>
        <label htmlFor="resume" className="block text-sm font-medium text-brand-light mb-2">
          Your Resume
        </label>
        <textarea
          id="resume"
          rows={10}
          className="w-full bg-neutral-900 border border-neutral-700 rounded-md p-3 text-neutral-100 focus:ring-2 focus:ring-brand-primary focus:border-brand-primary transition duration-200"
          placeholder="Paste your full resume text here..."
          value={resume}
          onChange={(e) => setResume(e.target.value)}
        />
      </div>
      <div>
        <label htmlFor="job-description" className="block text-sm font-medium text-brand-light mb-2">
          Job Description
        </label>
        <textarea
          id="job-description"
          rows={10}
          className="w-full bg-neutral-900 border border-neutral-700 rounded-md p-3 text-neutral-100 focus:ring-2 focus:ring-brand-primary focus:border-brand-primary transition duration-200"
          placeholder="Paste the job description here..."
          value={jobDescription}
          onChange={(e) => setJobDescription(e.target.value)}
        />
      </div>
      <div>
        <label htmlFor="experience-level" className="block text-sm font-medium text-brand-light mb-2">
          Experience Level
        </label>
        <select
          id="experience-level"
          className="w-full bg-neutral-900 border border-neutral-700 rounded-md p-3 text-neutral-100 focus:ring-2 focus:ring-brand-primary focus:border-brand-primary transition duration-200"
          value={experienceLevel}
          onChange={(e) => setExperienceLevel(e.target.value as ExperienceLevel)}
        >
          {EXPERIENCE_LEVELS.map((level) => (
            <option key={level.value} value={level.value}>
              {level.label}
            </option>
          ))}
        </select>
      </div>
      <button
        onClick={onAnalyze}
        disabled={isLoading}
        className="w-full bg-gradient-to-r from-brand-primary to-brand-secondary text-white font-bold py-3 px-4 rounded-md hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-opacity duration-200 flex items-center justify-center"
      >
        {isLoading ? (
          <>
            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Analyzing...
          </>
        ) : (
          'Analyze My Resume'
        )}
      </button>
    </div>
  );
};
