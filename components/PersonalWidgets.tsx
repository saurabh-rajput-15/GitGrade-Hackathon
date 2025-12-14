import React from 'react';
import { DeveloperProfile, SkillAnalysis, ScoreExplanation, Simulation } from '../types';

// --- Developer Profile Card ---
export const DeveloperProfileCard: React.FC<{ profile: DeveloperProfile }> = ({ profile }) => {
  return (
    <div className="glass-panel p-6 sm:p-8 rounded-2xl border-l-4 border-l-blue-500 relative overflow-hidden h-full flex flex-col justify-center">
      <div className="absolute -top-6 -right-6 p-4 opacity-5 pointer-events-none">
        <svg className="w-40 h-40 text-blue-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" /></svg>
      </div>
      <div className="relative z-10">
        <h3 className="text-white font-bold text-xl mb-6 flex items-center gap-2">
          <span>👤</span> Developer Profile
        </h3>
        <div className="space-y-6">
          <div>
            <span className="text-xs font-bold text-blue-400 uppercase tracking-widest block mb-1">Experience Level</span>
            <p className="text-white font-mono text-2xl sm:text-3xl font-bold">{profile.experienceLevel}</p>
          </div>
          <div>
            <span className="text-xs font-bold text-gray-500 uppercase tracking-widest block mb-1">Observed Habits</span>
            <p className="text-gray-300 text-sm sm:text-base leading-relaxed">{profile.habits}</p>
          </div>
          <div>
            <span className="text-xs font-bold text-gray-500 uppercase tracking-widest block mb-1">Key Strength</span>
            <p className="text-gray-300 text-sm sm:text-base leading-relaxed">{profile.keyStrength}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- Skill Analysis Matrix ---
export const SkillMatrix: React.FC<{ skills: SkillAnalysis }> = ({ skills }) => {
  return (
    <div className="glass-panel p-6 sm:p-8 rounded-2xl h-full">
      <h3 className="text-white font-bold text-xl mb-6 flex items-center">
        <svg className="w-6 h-6 mr-3 text-purple-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
        Skill Signal Analysis
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Demonstrated */}
        <div className="space-y-3">
          <h4 className="text-xs font-bold text-green-500 uppercase flex items-center mb-2 tracking-wide">
            <span className="w-2 h-2 rounded-full bg-green-500 mr-2"></span> Strong Signals
          </h4>
          <div className="space-y-2">
            {skills.demonstrated.length > 0 ? skills.demonstrated.map((s, i) => (
              <div key={i} className="bg-green-500/10 border border-green-500/20 text-green-300 px-3 py-2 rounded-lg text-sm font-medium">
                {s}
              </div>
            )) : <div className="text-gray-600 text-sm italic px-2">None detected</div>}
          </div>
        </div>

        {/* Partially Demonstrated */}
        <div className="space-y-3">
          <h4 className="text-xs font-bold text-yellow-500 uppercase flex items-center mb-2 tracking-wide">
            <span className="w-2 h-2 rounded-full bg-yellow-500 mr-2"></span> Developing
          </h4>
          <div className="space-y-2">
            {skills.partiallyDemonstrated.length > 0 ? skills.partiallyDemonstrated.map((s, i) => (
              <div key={i} className="bg-yellow-500/10 border border-yellow-500/20 text-yellow-300 px-3 py-2 rounded-lg text-sm font-medium">
                {s}
              </div>
            )) : <div className="text-gray-600 text-sm italic px-2">None detected</div>}
          </div>
        </div>

        {/* Missing */}
        <div className="space-y-3">
          <h4 className="text-xs font-bold text-red-500 uppercase flex items-center mb-2 tracking-wide">
            <span className="w-2 h-2 rounded-full bg-red-500 mr-2"></span> Missing / Critical
          </h4>
          <div className="space-y-2">
            {skills.missing.length > 0 ? skills.missing.map((s, i) => (
              <div key={i} className="bg-red-500/10 border border-red-500/20 text-red-300 px-3 py-2 rounded-lg text-sm font-medium">
                {s}
              </div>
            )) : <div className="text-gray-600 text-sm italic px-2">None detected</div>}
          </div>
        </div>
      </div>
    </div>
  );
};

// --- Score Explainer ---
export const ScoreExplainer: React.FC<{ explanations: ScoreExplanation[] }> = ({ explanations }) => {
  return (
    <div className="space-y-4">
      <h3 className="text-white font-bold text-lg px-2">Analysis Breakdown</h3>
      <div className="space-y-4">
        {explanations.map((item, idx) => (
          <div key={idx} className="bg-gray-900/40 border border-gray-800 rounded-xl p-5 flex flex-col gap-4">
            <div className="flex items-center justify-between border-b border-gray-800 pb-3">
              <span className="text-gray-300 text-sm font-bold uppercase tracking-wide">{item.category}</span>
              <div className="flex items-baseline">
                <span className={`text-xl font-mono font-bold ${item.score > 70 ? 'text-green-400' : item.score > 40 ? 'text-yellow-400' : 'text-red-400'}`}>{item.score}</span>
                <span className="text-gray-600 text-xs ml-1">/100</span>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div className="bg-red-900/10 p-3 rounded-lg border border-red-500/10">
                <span className="text-red-400 font-bold text-[10px] uppercase block mb-1">Found (Actual)</span>
                <p className="text-gray-300 leading-snug">{item.actual}</p>
              </div>
              <div className="bg-green-900/10 p-3 rounded-lg border border-green-500/10">
                <span className="text-green-400 font-bold text-[10px] uppercase block mb-1">Expected (Target)</span>
                <p className="text-gray-300 leading-snug">{item.expected}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// --- Simulation Panel ---
export const SimulationPanel: React.FC<{ sim: Simulation }> = ({ sim }) => {
  return (
    <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-blue-500/20 bg-gradient-to-br from-blue-900/20 to-transparent h-full flex flex-col justify-center text-center">
      <h3 className="text-blue-200 font-bold text-sm uppercase tracking-widest mb-6">Impact Simulation</h3>
      
      <div className="flex items-center justify-center gap-4 sm:gap-8 mb-8">
        <div className="text-center">
           <div className="text-gray-500 text-[10px] sm:text-xs uppercase font-bold mb-2">Current</div>
           <div className="text-3xl sm:text-4xl font-mono font-bold text-white">{sim.currentScore}</div>
           <div className="text-[10px] sm:text-xs text-gray-500 mt-1 max-w-[80px] mx-auto leading-tight">{sim.currentLevel}</div>
        </div>
        
        <div className="flex flex-col items-center">
          <span className="text-green-400 text-xs font-bold mb-1">+{sim.potentialScore - sim.currentScore}</span>
          <svg className="w-8 h-8 sm:w-10 sm:h-10 text-blue-500 animate-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor">
             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 7l5 5m0 0l-5 5m5-5H6" />
          </svg>
        </div>

        <div className="text-center">
           <div className="text-blue-400 text-[10px] sm:text-xs uppercase font-bold mb-2">Potential</div>
           <div className="text-4xl sm:text-5xl font-mono font-bold text-blue-400">{sim.potentialScore}</div>
           <div className="text-[10px] sm:text-xs text-blue-300 mt-1 max-w-[80px] mx-auto leading-tight">{sim.levelAfterUpgrade}</div>
        </div>
      </div>
      
      <p className="text-xs sm:text-sm text-gray-400 px-4">
        Following the plan will likely move you to the next maturity level.
      </p>
    </div>
  );
};