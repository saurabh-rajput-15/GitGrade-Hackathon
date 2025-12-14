import React from 'react';
import { RoadmapStep } from '../types';

interface RoadmapProps {
  steps: RoadmapStep[];
  estimatedTime: string;
}

const Roadmap: React.FC<RoadmapProps> = ({ steps, estimatedTime }) => {
  return (
    <div className="w-full">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-white flex items-center mb-2 sm:mb-0">
          <span className="bg-blue-600 w-1 h-6 mr-3 rounded-full"></span>
          Improvement Roadmap
        </h3>
        <div className="text-sm text-gray-400 bg-gray-800/50 px-3 py-1 rounded-lg border border-gray-700">
          Est. Time: <span className="text-gray-200 font-mono">{estimatedTime}</span>
        </div>
      </div>
      
      <div className="relative border-l border-gray-700 ml-4 space-y-8">
        {steps.map((step, idx) => (
          <div key={idx} className="mb-8 ml-8 relative group">
            {/* Dot */}
            <span className={`absolute -left-[41px] top-1 flex items-center justify-center w-6 h-6 rounded-full ring-4 ring-gray-900 ${
               step.priority === 'Critical' ? 'bg-red-500' : 
               step.priority === 'Important' ? 'bg-amber-500' : 'bg-emerald-500'
            }`}>
              <span className="w-2 h-2 bg-white rounded-full"></span>
            </span>
            
            {/* Content */}
            <div className="glass-panel p-5 rounded-xl border-l-4 border-l-transparent hover:border-l-blue-500 transition-all">
              <div className="flex flex-wrap justify-between items-start mb-2 gap-2">
                <h4 className="text-lg font-semibold text-gray-100">{step.title}</h4>
                <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded ${
                   step.priority === 'Critical' ? 'bg-red-500/20 text-red-400' : 
                   step.priority === 'Important' ? 'bg-amber-500/20 text-amber-400' : 'bg-emerald-500/20 text-emerald-400'
                }`}>
                  {step.priority}
                </span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed mb-3">{step.description}</p>
              
              {/* Learning Outcome */}
              <div className="flex items-center text-xs text-blue-400/80 bg-blue-900/10 px-2 py-1 rounded w-fit">
                <svg className="w-3 h-3 mr-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
                Skill: <span className="font-semibold ml-1">{step.learningOutcome}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Roadmap;
