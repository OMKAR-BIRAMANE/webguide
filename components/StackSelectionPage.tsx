import React from 'react';

interface Stack {
  name: string;
  logo: string;
}

interface StackSelectionPageProps {
  onSelect: (stack: Stack) => void;
  onBack: () => void;
}

const STACKS: Stack[] = [
  { name: 'Next.js (React)', logo: 'https://img.icons8.com/?size=100&id=yUdJlcKanVbh&format=png&color=000000' },
  { name: 'Vite (React)', logo: 'https://upload.wikimedia.org/wikipedia/commons/f/f1/Vitejs-logo.svg' },
  { name: 'Angular', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/cf/Angular_full_color_logo.svg/2048px-Angular_full_color_logo.svg.png' },
  { name: 'Vue.js', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/95/Vue.js_Logo_2.svg/1200px-Vue.js_Logo_2.svg.png' },
];

const StackSelectionPage: React.FC<StackSelectionPageProps> = ({ onSelect, onBack }) => (
  <div>
    <button onClick={onBack} className="mb-6 text-sky-400 hover:text-sky-300 flex items-center gap-2">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={1.5}
        stroke="currentColor"
        className="w-5 h-5"
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
      </svg>
      Back to Topics
    </button>
    <h2 className="text-3xl font-bold text-center mb-2 text-slate-100">Choose your Technology Stack</h2>
    <p className="text-center text-slate-400 mb-8">Select the framework you want to use.</p>
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
      {STACKS.map((stack) => (
        <button
          key={stack.name}
          onClick={() => onSelect(stack)}
          className="bg-slate-800 p-6 rounded-xl flex flex-col items-center justify-center gap-4 hover:bg-slate-700 hover:-translate-y-1 transition-all duration-300 shadow-lg border border-slate-700"
        >
          <img
            src={stack.logo}
            alt={`${stack.name} logo`}
            className="h-16 w-16 object-contain"
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = 'https://placehold.co/64x64/1e293b/94a3b8?text=Logo';
            }}
          />
          <h3 className="text-lg font-bold text-slate-200">{stack.name}</h3>
        </button>
      ))}
    </div>
  </div>
);

export default StackSelectionPage;