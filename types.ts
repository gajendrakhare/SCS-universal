export type ExperienceLevel = 'fresher' | 'entry' | 'mid' | 'senior' | 'executive';

export interface BulletPointRewrite {
  before: string;
  after: string;
}

export interface AnalysisResponse {
  ats_score: number;
  job_fit_score: number;
  matched_keywords: string[];
  missing_keywords: string[];
  recommended_keywords: string[];
  observations: string;
  improvement_recommendations: {
    headline_summary: string;
    skills_section: string;
    experience_section: string;
    formatting: string;
  };
  ats_summary: string;
  custom_advice: {
    fresher: string;
    entry: string;
    mid: string;
    senior: string;
    executive: string;
  };
  bullet_point_rewrites: BulletPointRewrite[];
}
