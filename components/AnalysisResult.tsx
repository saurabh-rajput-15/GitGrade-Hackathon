import React, { useState } from 'react';
import { AnalysisResult as AnalysisResultType, RepoDetails } from '../types';
import Roadmap from './Roadmap';
import SmartReadme from './SmartReadme';
import CommitJourney from './CommitJourney';
import WeeklyPlan from './WeeklyPlan';
import { RecruiterDecisionCard, ReadinessPanel, HygieneCard, OriginalityCard, RiskAssessmentCard } from './SelectionWidgets';
import { DeveloperProfileCard, SkillMatrix, ScoreExplainer, SimulationPanel } from './PersonalWidgets';
import ScoreGauge from './ScoreGauge';

interface AnalysisResultProps {
  result: AnalysisResultType;
  repoDetails: RepoDetails;
  onReset: () => void;
}

type Mode = 'personal' | 'recruiter';

const AnalysisResult: React.FC<AnalysisResultProps> = ({ result, repoDetails, onReset }) => {
  const [mode, setMode] = useState<Mode>('personal');

  return (
    <div className="w-full max-w-7xl mx-auto space-y-6 sm:space-y-8 animate-fade-in-up pb-12">
      
      {/* HEADER & CONTROLS */}
      <div className="glass-panel p-4 sm:p-6 rounded-2xl flex flex-col md:flex-row justify-between items-center gap-6 sticky top-20 z-40 shadow-2xl shadow-black/50 border-t border-white/10">
        <div className="w-full md:w-auto text-center md:text-left">
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight flex flex-wrap justify-center md:justify-start items-center gap-2 sm:gap-3">
            <span className="truncate max-w-[200px] sm:max-w-xs">{repoDetails.name}</span>
            {repoDetails.language !== 'Unknown' && (
              <span className="text-xs font-mono font-normal text-gray-400 bg-gray-800 px-2 py-1 rounded border border-gray-700">
                {repoDetails.language}
              </span>
            )}
          </h2>
          <p className="text-gray-400 mt-1 font-mono text-xs sm:text-sm truncate max-w-[300px] sm:max-w-md mx-auto md:mx-0">
            {repoDetails.full_name}
          </p>
        </div>

        {/* RESPONSIVE MODE TOGGLE */}
        <div className="w-full md:w-auto flex flex-col sm:flex-row items-center gap-4">
          <div className="w-full sm:w-auto bg-gray-900 p-1 rounded-xl flex items-center border border-gray-700 relative">
             <button
               onClick={() => setMode('personal')}
               className={`flex-1 sm:flex-none px-4 sm:px-6 py-2.5 rounded-lg text-sm font-bold transition-all flex items-center justify-center gap-2 ${
                 mode === 'personal' 
                   ? 'bg-blue-600 text-white shadow-lg' 
                   : 'text-gray-400 hover:text-white hover:bg-white/5'
               }`}
             >
               <span>👨‍💻</span> <span className="hidden sm:inline">Personal Mode</span><span className="sm:hidden">Personal</span>
             </button>
             <button
               onClick={() => setMode('recruiter')}
               className={`flex-1 sm:flex-none px-4 sm:px-6 py-2.5 rounded-lg text-sm font-bold transition-all flex items-center justify-center gap-2 ${
                 mode === 'recruiter' 
                   ? 'bg-purple-600 text-white shadow-lg' 
                   : 'text-gray-400 hover:text-white hover:bg-white/5'
               }`}
             >
               <span>👔</span> <span className="hidden sm:inline">Recruiter Mode</span><span className="sm:hidden">Recruiter</span>
             </button>
          </div>

          <button 
             onClick={onReset}
             className="hidden sm:block px-4 py-2.5 bg-gray-800 hover:bg-gray-700 text-gray-300 rounded-xl text-sm font-medium transition border border-gray-700"
           >
             Analyze Another
          </button>
        </div>
      </div>

      {/* ========================================================= */}
      {/*                   RECRUITER MODE                        */}
      {/* ========================================================= */}
      {mode === 'recruiter' && (
        <div className="space-y-6 animate-fade-in-up">
           
           {/* 1. Executive Summary */}
           <div className="glass-panel p-5 sm:p-8 rounded-2xl border-l-4 border-l-purple-500">
             <h3 className="text-gray-400 text-xs font-bold uppercase tracking-wider mb-3">Executive Summary (10s Read)</h3>
             <p className="text-gray-100 text-base sm:text-lg leading-relaxed">{result.executiveSummary}</p>
           </div>

           {/* 2. Decision & Stats */}
           <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-8 order-2 lg:order-1 h-full">
                 <RecruiterDecisionCard decision={result.recruiterDecision} />
              </div>
              <div className="lg:col-span-4 order-1 lg:order-2">
                 <ScoreGauge score={result.score} level={result.maturity} />
              </div>
           </div>

           {/* 3. Role Fit & Risks */}
           <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
             <div className="space-y-6 h-full flex flex-col">
               <h3 className="text-white font-bold text-lg px-2">Role Fit Prediction</h3>
               <div className="flex-1 space-y-6">
                  <ReadinessPanel readiness={result.readiness} />
                  <OriginalityCard originality={result.projectOriginality} />
               </div>
             </div>
             <div className="space-y-6 h-full flex flex-col">
               <h3 className="text-white font-bold text-lg px-2">Risk & Engineering Health</h3>
               <div className="flex-1 space-y-6">
                  <RiskAssessmentCard risks={result.hiringRisks} />
                  <HygieneCard hygiene={result.gitHygiene} />
               </div>
             </div>
           </div>

           {/* 4. Final Verdict */}
           <div className="bg-gradient-to-br from-gray-900 via-gray-900 to-gray-800 p-8 sm:p-10 rounded-2xl border border-gray-700 text-center shadow-xl">
             <span className="text-gray-500 text-xs font-bold uppercase tracking-widest mb-3 block">Final Verdict</span>
             <p className="text-xl sm:text-2xl md:text-3xl text-white font-serif italic max-w-4xl mx-auto leading-relaxed">"{result.finalVerdict}"</p>
           </div>
        </div>
      )}

      {/* ========================================================= */}
      {/*                    PERSONAL MODE                        */}
      {/* ========================================================= */}
      {mode === 'personal' && (
        <div className="space-y-6 sm:space-y-8 animate-fade-in-up">
           
           {/* 1. Profile & Skills */}
           <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
             <div className="lg:col-span-1">
               <DeveloperProfileCard profile={result.developerProfile} />
             </div>
             <div className="lg:col-span-2">
               <SkillMatrix skills={result.skillAnalysis} />
             </div>
           </div>

           {/* 2. Simulation & Commits */}
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
             <div className="lg:col-span-1 h-full">
               <SimulationPanel sim={result.simulation} />
             </div>
             <div className="md:col-span-2 lg:col-span-2">
               <CommitJourney commits={result.nextThreeCommits} />
             </div>
           </div>

           {/* 3. Detailed Explanations & Plan */}
           <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
             <div className="lg:col-span-5 space-y-6">
                <ScoreGauge score={result.score} level={result.maturity} />
                <ScoreExplainer explanations={result.scoreExplanations} />
             </div>
             <div className="lg:col-span-7 space-y-6">
               <WeeklyPlan plan={result.oneWeekPlan} />
               <div className="glass-panel p-4 sm:p-8 rounded-2xl border border-gray-700/50">
                  <h3 className="text-white font-bold mb-6 text-xl">Improvement Roadmap</h3>
                  <Roadmap steps={result.roadmap} estimatedTime={result.estimatedTime || "1 week"} />
               </div>
             </div>
           </div>

           {/* 4. Tools & Confidence */}
           <div className="grid grid-cols-1 gap-8 pt-4">
             <div>
                <h3 className="text-white font-bold text-lg mb-4 px-2">Smart README Generator</h3>
                <SmartReadme content={result.readmeTemplate} />
             </div>
             
             <div className="mt-4 text-center bg-gradient-to-r from-blue-900/10 via-purple-900/10 to-blue-900/10 border border-white/10 p-8 sm:p-12 rounded-3xl">
                <span className="text-4xl block mb-4">🚀</span>
                <h3 className="text-white font-bold text-xl sm:text-2xl mb-3">Mentor's Note</h3>
                <p className="text-gray-300 italic text-lg sm:text-xl max-w-3xl mx-auto leading-relaxed">"{result.confidenceBooster}"</p>
             </div>
           </div>
        </div>
      )}

      {/* FOOTER ACTIONS MOBILE */}
      <div className="sm:hidden mt-8 text-center pb-8">
        <button 
           onClick={onReset}
           className="w-full px-6 py-3 bg-gray-800 hover:bg-gray-700 text-gray-300 rounded-xl text-sm font-bold border border-gray-700 transition"
         >
           Analyze Another Repository
        </button>
      </div>

      {/* Disclaimer */}
      <div className="text-center text-xs text-gray-600 pt-8 border-t border-gray-800/50">
        <p>Ethical Disclaimer: This evaluation is based solely on publicly observable GitHub data. Private or offline work is not assessed.</p>
      </div>

    </div>
  );
};

export default AnalysisResult;