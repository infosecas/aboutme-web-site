import React from 'react';

export const ActivityGraph = () => {
  const days = Array.from({ length: 364 }, () => Math.floor(Math.random() * 5));
  const months = ['Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb'];

  return (
    <div className="mt-8">
      <div className="flex justify-between text-xs text-neutral-500 mb-2 px-2">
        {months.map(m => <span key={m}>{m}</span>)}
      </div>
      <div className="grid grid-flow-col grid-rows-7 gap-1 overflow-x-auto pb-2 scrollbar-hide">
        {days.map((level, i) => (
          <div 
            key={i} 
            className={`w-3 h-3 rounded-sm ${
              level === 0 ? 'bg-neutral-800/50' :
              level === 1 ? 'bg-neutral-700' :
              level === 2 ? 'bg-neutral-600' :
              level === 3 ? 'bg-neutral-500' :
              'bg-neutral-400'
            }`}
          />
        ))}
      </div>
    </div>
  );
};
