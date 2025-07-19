import React from 'react';

interface HeaderProps {
  user: any;
  onSignOut: () => void;
}

const Header: React.FC<HeaderProps> = ({ user, onSignOut }) => (
  <header className="flex justify-between items-center pb-4 border-b border-slate-700">
    <div className="flex items-center gap-3">
      <svg
        className="w-8 h-8 text-sky-400"
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={1.5}
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3-4.5 12"
        />
      </svg>
      <h1 className="text-2xl font-bold text-slate-100">WebApp Guide Builder</h1>
    </div>
    {user && (
      <button
        onClick={onSignOut}
        className="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded-lg transition-colors duration-300 text-sm"
      >
        Sign Out
      </button>
    )}
  </header>
);

export default Header;