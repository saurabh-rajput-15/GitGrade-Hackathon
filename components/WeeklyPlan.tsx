import React from 'react';
import { DailyTask } from '../types';

interface WeeklyPlanProps {
  plan: DailyTask[];
}

const WeeklyPlan: React.FC<WeeklyPlanProps> = ({ plan }) => {
  return (
    <div className="space-y-4">
      <h3 className="text-white font-bold text-lg flex items-center">
        <svg className="w-5 h-5 mr-2 text-purple-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
        One-Week Upgrade Plan
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {plan.map((day, idx) => (
          <div key={idx} className="bg-gray-900/60 border border-gray-800 p-4 rounded-xl hover:bg-gray-800/60 transition-colors">
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs font-bold text-purple-400 uppercase tracking-wider">{day.day}</span>
              <span className="text-[10px] text-gray-500 bg-gray-950 px-2 py-0.5 rounded">{day.time}</span>
            </div>
            <p className="text-gray-300 text-sm font-medium leading-snug">{day.task}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WeeklyPlan;
