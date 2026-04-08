import React from 'react';

export const ServiceCard = ({ title, description, icon: Icon, gradient }) => (
  <div className="bg-[#111] border border-neutral-800 rounded-3xl p-6 flex flex-col items-center text-center relative overflow-hidden group hover:border-neutral-700 transition-all duration-300">
    <div className={`w-24 h-24 rounded-3xl bg-gradient-to-br ${gradient} p-1 mb-6 group-hover:scale-105 transition-transform`}>
      <div className="w-full h-full bg-[#111] rounded-3xl flex items-center justify-center">
        <Icon className="w-10 h-10 text-white" />
      </div>
    </div>
    <h3 className="text-lg font-semibold text-white mb-2">{title}</h3>
    <p className="text-neutral-400 text-sm leading-relaxed max-w-[250px]">
      {description}
    </p>
  </div>
);