import React from 'react';
import { CommitAction } from '../types';

interface CommitJourneyProps {
  commits: CommitAction[];
}

const CommitJourney: React.FC<CommitJourneyProps> = ({ commits }) => {
  return (
    <div className="w-full">
      <h3 className="text-xl font-bold text-white mb-6 flex items-center">
        <svg className="w-6 h-6 mr-3 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
        Path to Selection: Next 3 Commits
      </h3>
      
      <div className="space-y-0">
        {commits.map((commit, idx) => (
          <div key={idx} className="relative pl-8 pb-8 last:pb-0">
            {/* Connector Line */}
            {idx !== commits.length - 1 && (
              <div className="absolute left-[11px] top-8 bottom-0 w-0.5 bg-gray-800"></div>
            )}
            
            {/* Number Badge */}
            <div className="absolute left-0 top-0 w-6 h-6 rounded-full bg-gray-800 border border-gray-600 text-gray-300 text-xs font-bold flex items-center justify-center z-10">
              {idx + 1}
            </div>

            <div className="bg-gray-900/40 border border-gray-700/50 rounded-xl p-5 hover:border-blue-500/50 transition-colors group">
               <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-3">
                 <div className="font-mono text-sm bg-black/30 px-3 py-1.5 rounded text-yellow-400 border border-yellow-500/10 w-fit">
                   git commit -m "{commit.message}"
                 </div>
                 <div className="flex gap-2 text-xs">
                   {commit.files.map((f, i) => (
                     <span key={i} className="text-blue-300 bg-blue-900/20 px-2 py-1 rounded border border-blue-500/10">
                       {f}
                     </span>
                   ))}
                 </div>
               </div>
               <p className="text-gray-400 text-sm border-l-2 border-gray-700 pl-3 group-hover:border-blue-500/50 transition-colors">
                 <span className="text-gray-500 font-semibold uppercase text-[10px] tracking-wide block mb-1">Impact on Selection</span>
                 {commit.impact}
               </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CommitJourney;
