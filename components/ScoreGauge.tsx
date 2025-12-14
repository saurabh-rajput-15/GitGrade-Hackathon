import React from 'react';

interface ScoreGaugeProps {
  score: number;
  level: string;
}

const ScoreGauge: React.FC<ScoreGaugeProps> = ({ score, level }) => {
  // Use a viewBox-based SVG for true responsiveness
  const radius = 60;
  const stroke = 8;
  const normalizedRadius = radius - stroke * 2;
  const circumference = normalizedRadius * 2 * Math.PI;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  const getColor = (s: number) => {
    if (s >= 80) return '#10b981'; // Emerald 500
    if (s >= 50) return '#f59e0b'; // Amber 500
    return '#ef4444'; // Red 500
  };

  const color = getColor(score);

  const getBadgeStyle = (lvl: string) => {
    if (lvl.includes('Production') || lvl.includes('Open-Source')) return 'border-emerald-500/30 text-emerald-400 bg-emerald-500/10';
    if (lvl.includes('Internship') || lvl.includes('Advanced')) return 'border-blue-500/30 text-blue-400 bg-blue-500/10';
    if (lvl.includes('Academic') || lvl.includes('Intermediate')) return 'border-amber-500/30 text-amber-400 bg-amber-500/10';
    return 'border-gray-500/30 text-gray-400 bg-gray-500/10';
  };

  return (
    <div className="flex flex-col items-center justify-center p-6 glass-panel rounded-2xl w-full h-full transform hover:scale-[1.02] transition-transform duration-300">
      <div className="relative w-40 h-40 flex items-center justify-center">
        <svg
          viewBox={`0 0 ${radius * 2} ${radius * 2}`}
          className="w-full h-full transform -rotate-90"
        >
          <circle
            stroke="#1f2937" // Gray 800
            strokeWidth={stroke}
            fill="transparent"
            r={normalizedRadius}
            cx={radius}
            cy={radius}
          />
          <circle
            stroke={color}
            strokeWidth={stroke}
            strokeDasharray={circumference + ' ' + circumference}
            style={{ strokeDashoffset, transition: 'stroke-dashoffset 1s ease-in-out' }}
            strokeLinecap="round"
            fill="transparent"
            r={normalizedRadius}
            cx={radius}
            cy={radius}
          />
        </svg>
        <div className="absolute flex flex-col items-center inset-0 justify-center">
          <span className="text-4xl sm:text-5xl font-bold font-mono text-white tracking-tighter">{score}</span>
          <span className="text-[10px] text-gray-500 uppercase tracking-widest mt-1">/100</span>
        </div>
      </div>
      
      <div className="mt-6 text-center w-full px-2">
        <div className={`inline-block px-4 py-1.5 rounded-full text-xs font-bold border whitespace-normal sm:whitespace-nowrap ${getBadgeStyle(level)}`}>
          {level}
        </div>
      </div>
    </div>
  );
};

export default ScoreGauge;