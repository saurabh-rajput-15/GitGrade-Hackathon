import React from 'react';
import { CommitAction } from '../types';

interface NextCommitProps {
  suggestion: CommitAction;
}

const NextCommit: React.FC<NextCommitProps> = ({ suggestion }) => {
  return (
    <div className="glass-panel p-6 rounded-xl border border-blue-500/30 bg-blue-900/10">
      <div className="flex items-center gap-2 mb-4">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-blue-400" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M12.316 3.051a1 1 0 01.633 1.265l-4 12a1 1 0 11-1.898-.632l4-12a1 1 0 011.265-.633zM5.707 6.293a1 1 0 010 1.414L3.414 10l2.293 2.293a1 1 0 11-1.414 1.414l-3-3a1 1 0 010-1.414l3-3a1 1 0 011.414 0zm8.586 0a1 1 0 011.414 0l3 3a1 1 0 010 1.414l-3 3a1 1 0 11-1.414-1.414L16.586 10l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
        </svg>
        <h3 className="text-white font-bold text-lg">Your Next Best Commit</h3>
      </div>
      
      <div className="bg-gray-950 rounded-lg p-4 font-mono text-sm shadow-inner border border-gray-800">
        <div className="flex text-green-400 mb-2">
          <span className="mr-2">$</span>
          <span>git add <span className="text-blue-300">{suggestion.files.join(' ')}</span></span>
        </div>
        <div className="flex text-green-400">
          <span className="mr-2">$</span>
          <span>git commit -m "<span className="text-yellow-300">{suggestion.message}</span>"</span>
        </div>
      </div>

      <div className="mt-4 flex justify-between items-start text-sm">
        <div className="text-gray-400 max-w-[70%]">
          <span className="text-gray-300 font-semibold">Why: </span>
          {suggestion.impact}
        </div>
        <div className="text-right">
          <span className="block text-xs text-gray-500 uppercase">Est. Effort</span>
          <span className="text-white font-medium">Medium</span>
        </div>
      </div>
    </div>
  );
};

export default NextCommit;