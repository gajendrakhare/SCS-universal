import React from 'react';
import { AnalysisResponse, ExperienceLevel } from '../types';
import { ScoreGauge } from './ScoreGauge';

interface AnalysisResultProps {
  analysis: AnalysisResponse | null;
  isLoading: boolean;
  error: string | null;
  experienceLevel: ExperienceLevel;
}

const KeywordList: React.FC<{ title: string; keywords: string[]; icon: string; color: string;}> = ({ title, keywords, icon, color }) => (
    <div>
        <h4 className={`flex items-center text-lg font-semibold mb-2 ${color}`}>
            {icon}
            <span className="ml-2">{title}</span>
        </h4>
        {keywords.length > 0 ? (
            <div className="flex flex-wrap gap-2">
                {keywords.map((kw, i) => (
                    <span key={i} className="bg-neutral-700 text-neutral-200 text-sm px-2.5 py-1 rounded-full">{kw}</span>
                ))}
            </div>
        ) : (
            <p className="text-neutral-400 text-sm italic">None identified.</p>
        )}
    </div>
);

const RecommendationCard: React.FC<{ title: string, children: React.ReactNode }> = ({ title, children }) => (
  <div className="bg-neutral-800 p-4 rounded-lg">
    <h3 className="text-xl font-bold text-brand-light mb-3">{title}</h3>
    <div className="text-neutral-300 space-y-2">{children}</div>
  </div>
);


export const AnalysisResult: React.FC<AnalysisResultProps> = ({ analysis, isLoading, error, experienceLevel }) => {
  if (isLoading) {
    return (
      <div className="bg-neutral-800 p-6 rounded-lg shadow-lg flex flex-col items-center justify-center h-96">
        <svg className="animate-spin h-12 w-12 text-brand-primary" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
        <p className="mt-4 text-lg font-semibold">AI is analyzing your resume...</p>
        <p className="text-neutral-400">This might take a moment.</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-900/20 border border-red-500 text-red-300 p-6 rounded-lg shadow-lg text-center">
        <h3 className="text-xl font-bold mb-2">Analysis Failed</h3>
        <p>{error}</p>
      </div>
    );
  }

  if (!analysis) {
    return (
      <div className="bg-neutral-800 p-6 rounded-lg shadow-lg text-center h-96 flex flex-col justify-center">
        <h3 className="text-2xl font-bold text-neutral-100">Ready for Your Analysis?</h3>
        <p className="mt-2 text-neutral-400">Fill in your resume and a job description to get started.</p>
        <p className="mt-4 text-brand-light text-lg">Your detailed report will appear here.</p>
      </div>
    );
  }

  const getCustomAdvice = () => {
    return analysis.custom_advice[experienceLevel] || "No specific advice for this level.";
  };

  return (
    <div className="bg-neutral-800 p-6 rounded-lg shadow-lg space-y-6 animate-fade-in">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-center">
            <ScoreGauge score={analysis.ats_score} label="ATS Compliance" />
            <ScoreGauge score={analysis.job_fit_score} label="Job Fit Score" />
        </div>
        
        <RecommendationCard title="Keyword Match Summary">
            <div className="space-y-4">
                <KeywordList title="Matched Keywords" keywords={analysis.matched_keywords} icon="✅" color="text-green-400" />
                <KeywordList title="Missing Keywords" keywords={analysis.missing_keywords} icon="⚠️" color="text-yellow-400" />
                <KeywordList title="Recommended Additions" keywords={analysis.recommended_keywords} icon="💡" color="text-blue-400" />
            </div>
        </RecommendationCard>

        <RecommendationCard title="Key Observations">
            <p>{analysis.observations}</p>
        </RecommendationCard>

        <RecommendationCard title="Improvement Recommendations">
          <ul className="list-disc list-inside space-y-2">
            <li><strong>Headline & Summary:</strong> {analysis.improvement_recommendations.headline_summary}</li>
            <li><strong>Skills Section:</strong> {analysis.improvement_recommendations.skills_section}</li>
            <li><strong>Experience Section:</strong> {analysis.improvement_recommendations.experience_section}</li>
            <li><strong>Formatting & Layout:</strong> {analysis.improvement_recommendations.formatting}</li>
          </ul>
        </RecommendationCard>

        <RecommendationCard title="ATS-Optimized Summary Suggestion">
            <p className="italic bg-neutral-900 p-3 rounded-md border-l-4 border-brand-primary">{analysis.ats_summary}</p>
        </RecommendationCard>

        <RecommendationCard title="Customized Advice">
            <p>{getCustomAdvice()}</p>
        </RecommendationCard>

        <RecommendationCard title="Sample Bullet Point Rewrites">
            <div className="space-y-4">
                {analysis.bullet_point_rewrites.map((rewrite, i) => (
                    <div key={i} className="p-3 bg-neutral-900 rounded-md">
                        <p><strong className="text-red-400">Before:</strong> {rewrite.before}</p>
                        <p className="mt-1"><strong className="text-green-400">After:</strong> {rewrite.after}</p>
                    </div>
                ))}
            </div>
        </RecommendationCard>
    </div>
  );
};
