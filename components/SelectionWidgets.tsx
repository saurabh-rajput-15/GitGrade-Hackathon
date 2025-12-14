import React from 'react';
import { RecruiterDecision, ReadinessLevel, HiringRisk, GitHygiene, ProjectOriginality } from '../types';

// --- Recruiter Decision Card (Expanded) ---
export const RecruiterDecisionCard: React.FC<{ decision: RecruiterDecision }> = ({ decision }) => {
  const isYes = decision.status === 'Strong Yes';
  const isMaybe = decision.status === 'Maybe';
  const isNo = decision.status === 'No';

  let colorClass = isYes ? 'text-green-400' : isMaybe ? 'text-yellow-400' : 'text-red-400';
  let bgClass = isYes ? 'bg-green-900/10 border-green-500' : isMaybe ? 'bg-yellow-900/10 border-yellow-500' : 'bg-red-900/10 border-red-500';
  let badgeClass = isYes ? 'bg-green-500' : isMaybe ? 'bg-yellow-500' : 'bg-red-500';

  return (
    <div className={`relative overflow-hidden rounded-2xl p-5 sm:p-8 border-l-8 ${bgClass} h-full flex flex-col`}>
      <div className="flex flex-col sm:flex-row items-start justify-between mb-6">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className={`text-[10px] sm:text-xs font-bold uppercase tracking-widest px-2 py-1 rounded text-white ${badgeClass}`}>
              Hiring Decision
            </span>
          </div>
          <h2 className={`text-4xl sm:text-5xl font-black tracking-tight mb-2 leading-none ${colorClass}`}>
            {decision.status.toUpperCase()}
          </h2>
        </div>
        <div className={`mt-4 sm:mt-0 w-16 h-16 rounded-full border-4 flex items-center justify-center shrink-0 ${
          isYes ? 'border-green-500/50 text-green-500' : 
          isMaybe ? 'border-yellow-500/50 text-yellow-500' : 
          'border-red-500/50 text-red-500'
        }`}>
          {isYes ? (
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
          ) : isNo ? (
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" /></svg>
          ) : (
            <span className="text-3xl font-bold">?</span>
          )}
        </div>
      </div>
      
      <div className="space-y-4 mb-6 flex-grow">
        <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider">Key Factors</h4>
        <ul className="space-y-3">
          {decision.topReasons.map((reason, idx) => (
            <li key={idx} className="flex items-start text-gray-300 text-sm sm:text-base leading-snug">
              <span className={`mr-3 mt-1.5 w-2 h-2 rounded-full shrink-0 ${isYes ? 'bg-green-500' : isNo ? 'bg-red-500' : 'bg-yellow-500'}`}></span>
              {reason}
            </li>
          ))}
        </ul>
      </div>

      {!isYes && (
        <div className="bg-gray-950/50 p-4 rounded-xl border border-white/5 flex gap-4 items-start">
          <svg className="w-5 h-5 text-gray-400 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
          <div>
            <span className="text-gray-400 font-bold text-xs uppercase block mb-1">To Change My Mind</span>
            <p className="text-gray-300 text-sm italic leading-relaxed">{decision.fixToFlip}</p>
          </div>
        </div>
      )}
    </div>
  );
};

// --- Readiness Grid ---
export const ReadinessPanel: React.FC<{ readiness: ReadinessLevel[] }> = ({ readiness }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 h-full">
      {readiness.map((level, idx) => (
        <div key={idx} className="bg-gray-900/40 border border-gray-800 rounded-xl p-4 flex flex-col justify-between hover:bg-gray-800/40 transition">
          <div className="flex justify-between items-center mb-2">
            <span className="text-gray-400 font-bold text-xs uppercase tracking-wider">{level.stage}</span>
            <span className={`font-mono font-bold text-sm ${level.score > 75 ? 'text-green-400' : level.score > 40 ? 'text-yellow-400' : 'text-red-400'}`}>
              {level.score}%
            </span>
          </div>
          <div className="w-full bg-gray-800 h-2 rounded-full mb-3 overflow-hidden">
            <div 
              className={`h-2 rounded-full transition-all duration-1000 ${level.score > 75 ? 'bg-green-500' : level.score > 40 ? 'bg-yellow-500' : 'bg-red-500'}`} 
              style={{ width: `${level.score}%` }}
            ></div>
          </div>
          <p className="text-[11px] sm:text-xs text-gray-500 leading-snug">
            {level.reason}
          </p>
        </div>
      ))}
    </div>
  );
};

// --- Risk Assessment ---
export const RiskAssessmentCard: React.FC<{ risks: HiringRisk[] }> = ({ risks }) => {
  if (!risks || risks.length === 0) return null;
  return (
    <div className="bg-red-950/20 border border-red-500/20 rounded-2xl p-5 h-full">
      <h3 className="text-red-400 font-bold text-sm uppercase flex items-center mb-5 tracking-wider">
        <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
        Identified Risks
      </h3>
      <div className="space-y-4">
        {risks.map((item, idx) => (
          <div key={idx} className="flex items-start gap-3 bg-red-900/10 p-3 rounded-lg border border-red-500/10">
            <div className={`mt-0.5 px-2 py-0.5 rounded text-[10px] font-bold uppercase border tracking-wide shrink-0 ${
              item.level === 'High' ? 'bg-red-500/20 text-red-400 border-red-500/30' : 
              item.level === 'Medium' ? 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30' : 
              'bg-blue-500/20 text-blue-400 border-blue-500/30'
            }`}>
              {item.level}
            </div>
            <div>
              <span className="text-gray-200 text-sm font-bold block mb-0.5">{item.risk}</span>
              <span className="text-gray-500 text-xs block leading-snug">{item.description}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// --- Git Hygiene Card ---
export const HygieneCard: React.FC<{ hygiene: GitHygiene }> = ({ hygiene }) => {
  const color = hygiene.score >= 8 ? 'text-green-400' : hygiene.score >= 5 ? 'text-yellow-400' : 'text-red-400';
  const barColor = hygiene.score >= 8 ? 'bg-green-500' : hygiene.score >= 5 ? 'bg-yellow-500' : 'bg-red-500';
  
  return (
    <div className="glass-panel p-5 sm:p-6 rounded-2xl border-l-4 border-l-orange-500">
      <div className="flex justify-between items-center mb-3">
        <h3 className="text-white font-bold text-sm uppercase tracking-wider">Git Hygiene</h3>
        <span className={`font-mono font-bold text-lg ${color}`}>{hygiene.score}/10</span>
      </div>
      <div className="w-full bg-gray-800 h-2 rounded-full mb-3 overflow-hidden">
        <div className={`${barColor} h-2 rounded-full`} style={{ width: `${hygiene.score * 10}%` }}></div>
      </div>
      <p className="text-sm text-gray-400 leading-snug">{hygiene.summary}</p>
    </div>
  );
};

// --- Originality Card ---
export const OriginalityCard: React.FC<{ originality: ProjectOriginality }> = ({ originality }) => {
  const color = originality.score >= 8 ? 'text-purple-400' : 'text-gray-400';
  return (
    <div className="glass-panel p-5 sm:p-6 rounded-2xl border-l-4 border-l-purple-500">
      <div className="flex justify-between items-center mb-3">
        <h3 className="text-white font-bold text-sm uppercase tracking-wider">Originality</h3>
        <span className={`font-mono font-bold text-lg ${color}`}>{originality.score}/10</span>
      </div>
      <p className="text-sm text-gray-400 leading-snug">{originality.explanation}</p>
    </div>
  );
};