import React from 'react';
import Image from 'next/image';

interface Stack {
  name: string;
  logo: string;
}

interface StackSelectionPageProps {
  onSelect: (stack: Stack) => void;
  onBack: () => void;
}

const STACKS: Stack[] = [
  { name: 'Next.js (React)', logo: 'logos/icons8-nextjs-240.svg' },
  { name: 'Vite (React)', logo: '/logos/icons8-vite-240.svg' },
  { name: 'Angular', logo: '/logos/icons8-angularjs-240.svg' },
  { name: 'Vue.js', logo: '/logos/icons8-vuejs-240.svg' },
];

const StackSelectionPage: React.FC<StackSelectionPageProps> = ({ onSelect, onBack }) => (
  <div className="space-y-6">
    <button
      onClick={onBack}
      className="text-[var(--accent)] hover:text-[var(--accent-hover)] flex items-center gap-2 text-sm sm:text-base"
    >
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
    <h2 className="text-2xl sm:text-3xl font-semibold text-[var(--foreground)] text-center">
      Select Technology Stack
    </h2>
    <p className="text-center text-[var(--text-muted)] text-sm sm:text-base">
      Choose the framework for your project.
    </p>
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
      {STACKS.map((stack) => (
        <button
          key={stack.name}
          onClick={() => onSelect(stack)}
          className="bg-[var(--card-bg)] p-4 sm:p-6 rounded-lg border border-[var(--card-border)] flex flex-col items-center justify-center gap-4 hover:bg-[var(--card-border)] hover:shadow-md transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
        >
          <Image
            src={stack.logo}
            alt={`${stack.name} logo`}
            width={56}
            height={56}
            className="object-contain"
            onError={(e) => {
              e.currentTarget.src = '/logos/placeholder.png';
            }}
          />
          <h3 className="text-sm sm:text-base font-medium text-[var(--foreground)]">{stack.name}</h3>
        </button>
      ))}
    </div>
  </div>
);

export default StackSelectionPage;
