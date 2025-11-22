
import React from 'react';
import { Conspiracy } from '../types';

interface ConspiracyCardProps {
  conspiracy: Conspiracy;
  onSelect: (id: string) => void;
}

const ConspiracyCard: React.FC<ConspiracyCardProps> = ({ conspiracy, onSelect }) => {
  return (
    <div
      className="bg-gray-800 rounded-lg p-6 border border-gray-700 hover:border-cyan-500 transition-all duration-300 ease-in-out cursor-pointer group transform hover:-translate-y-1"
      onClick={() => onSelect(conspiracy.id)}
    >
      <h3 className="text-xl font-bold text-cyan-400 group-hover:text-cyan-300 mb-2 truncate">{conspiracy.title}</h3>
      <p className="text-gray-400 text-sm line-clamp-3">{conspiracy.summary}</p>
    </div>
  );
};

export default ConspiracyCard;
   