export interface GitHubRepoBasic {
  owner: string;
  name: string;
}

export interface RepoDetails {
  name: string;
  full_name: string;
  description: string;
  html_url: string;
  stargazers_count: number;
  forks_count: number;
  open_issues_count: number;
  language: string;
  created_at: string;
  updated_at: string;
  topics: string[];
}

export interface FileNode {
  name: string;
  type: 'file' | 'dir';
  path: string;
}

export interface CommitInfo {
  message: string;
  date: string;
  author: string;
}

export interface RepoContext {
  details: RepoDetails;
  files: FileNode[];
  readmeContent: string | null;
  recentCommits: CommitInfo[];
}

export interface RoadmapStep {
  title: string;
  description: string;
  priority: 'Critical' | 'Important' | 'Optional';
  learningOutcome: string;
}

// --- NEW PERSONAL MODE TYPES ---

export interface DeveloperProfile {
  experienceLevel: 'Beginner' | 'Intermediate' | 'Advanced';
  habits: string;
  keyStrength: string;
}

export interface SkillAnalysis {
  demonstrated: string[];
  partiallyDemonstrated: string[];
  missing: string[];
}

export interface ScoreExplanation {
  category: string; // e.g., "Testing"
  score: number;
  expected: string;
  actual: string;
  impact: string;
}

// --- NEW RECRUITER MODE TYPES ---

export interface RecruiterDecision {
  status: 'Strong Yes' | 'Maybe' | 'No';
  topReasons: string[];
  fixToFlip: string;
}

export interface HiringRisk {
  risk: string;
  level: 'High' | 'Medium' | 'Low';
  description: string;
}

export interface ReadinessLevel {
  stage: 'Internship' | 'Entry-Level' | 'Hackathon' | 'Open Source';
  score: number; // 0-100
  reason: string;
}

// --- SHARED / EXISTING TYPES ---

export interface CommitAction {
  order: number;
  message: string;
  files: string[];
  impact: string;
}

export interface SkillGap {
  skill: string;
  severity: 'High' | 'Medium';
  recommendation: string;
}

export interface Simulation {
  currentScore: number;
  potentialScore: number;
  currentLevel: string;
  levelAfterUpgrade: string;
}

export interface Breakdown {
  codeQuality: number;
  structure: number;
  documentation: number;
  testing: number;
  commits: number;
  relevance: number;
}

export interface DailyTask {
  day: string;
  time: string;
  task: string;
}

export interface GitHygiene {
  score: number; // 0-10
  summary: string;
}

export interface ProjectOriginality {
  score: number; // 0-10
  explanation: string;
}

export interface AnalysisResult {
  // Core
  score: number;
  maturity: string;
  summary: string;
  breakdown: Breakdown;
  estimatedTime: string;
  roadmap: RoadmapStep[];
  
  // Recruiter Mode Features
  executiveSummary: string;
  recruiterDecision: RecruiterDecision;
  readiness: ReadinessLevel[];
  hiringRisks: HiringRisk[];
  gitHygiene: GitHygiene;
  projectOriginality: ProjectOriginality;
  finalVerdict: string;
  
  // Personal Mode Features
  developerProfile: DeveloperProfile;
  skillAnalysis: SkillAnalysis;
  scoreExplanations: ScoreExplanation[]; // "Why you lost marks"
  nextThreeCommits: CommitAction[];
  oneWeekPlan: DailyTask[];
  simulation: Simulation;
  confidenceBooster: string;
  readmeTemplate: string;
}

export enum AnalysisStatus {
  IDLE = 'IDLE',
  FETCHING_GITHUB = 'FETCHING_GITHUB',
  ANALYZING_AI = 'ANALYZING_AI',
  COMPLETE = 'COMPLETE',
  ERROR = 'ERROR'
}
