import React, { useState } from 'react';

interface User {
  uid: string;
}

interface HeaderProps {
  user: User | null;
  onSignOut: () => void;
  toggleTheme: () => void;
  theme: string;
}

const Header: React.FC<HeaderProps> = ({ user, onSignOut, toggleTheme, theme }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  // Track the current page in local state
  const [page, setPageState] = useState<'topics' | 'stack' | 'guide'>('topics');

  // Helper to update page state
  function setPage(newPage: 'topics' | 'stack' | 'guide') {
    setPageState(newPage);
  }

  // State for selected topic
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);
  // State for selected stack
  const [selectedStack, setSelectedStack] = useState<string | null>(null);

  // State for selected guide
  const [selectedGuide, setSelectedGuide] = useState<string | null>(null);

  // Function to set guide (used to reset guide selection)
  function setGuide(guide: string | null) {
    setSelectedGuide(guide);
  }

  return (
    <header className="py-4 border-b border-[var(--card-border)] bg-[var(--background)]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl flex items-center justify-between">
        <div className="flex items-center gap-3">
          <svg
            className="w-8 h-8 text-[var(--accent)]"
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
          <h1 className="text-xl sm:text-2xl font-semibold text-[var(--foreground)]">WebApp Guide Builder</h1>
        </div>
        <div className="flex items-center gap-4">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full bg-[var(--card-bg)] hover:bg-[var(--card-border)] transition-colors"
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          >
            {theme === 'dark' ? (
              <svg className="w-5 h-5 text-[var(--foreground)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            ) : (
              <svg className="w-5 h-5 text-[var(--foreground)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
              </svg>
            )}
          </button>
          {user && (
            <>
              <button
                className="lg:hidden text-[var(--foreground)] hover:text-[var(--accent)] focus:outline-none"
                onClick={toggleMenu}
                aria-label="Toggle menu"
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d={isMenuOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16m-7 6h7'}
                  />
                </svg>
              </button>
              <button
                onClick={onSignOut}
                className="hidden lg:block bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white font-medium py-2 px-4 rounded-lg transition-colors duration-300 text-sm"
              >
                Sign Out
              </button>
            </>
          )}
        </div>
      </div>
      {user && isMenuOpen && (
        <div className="lg:hidden bg-[var(--card-bg)] border-t border-[var(--card-border)] mt-2">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl py-4">
            <button
              onClick={() => {
                setPage('topics');
                setSelectedTopic(null);
                setSelectedStack(null);
                setGuide(null);
                setIsMenuOpen(false);
              }}
              className={`block w-full text-left px-4 py-2 rounded-lg text-sm font-medium ${
                page === 'topics'
                  ? 'bg-[var(--accent)] text-white'
                  : 'text-[var(--text-muted)] hover:bg-[var(--card-border)]'
              }`}
            >
              Select Topic
            </button>
            {selectedTopic && (
              <button
                onClick={() => {
                  setPage('stack');
                  setSelectedStack(null);
                  setGuide(null);
                  setIsMenuOpen(false);
                }}
                className={`block w-full text-left px-4 py-2 rounded-lg text-sm font-medium ${
                  page === 'stack'
                    ? 'bg-[var(--accent)] text-white'
                    : 'text-[var(--text-muted)] hover:bg-[var(--card-border)]'
                }`}
              >
                Select Stack
              </button>
            )}
            {selectedStack && (
              <button
                onClick={() => {
                  setPage('guide');
                  setIsMenuOpen(false);
                }}
                className={`block w-full text-left px-4 py-2 rounded-lg text-sm font-medium ${
                  page === 'guide'
                    ? 'bg-[var(--accent)] text-white'
                    : 'text-[var(--text-muted)] hover:bg-[var(--card-border)]'
                }`}
              >
                View Guide
              </button>
            )}
            <button
              onClick={onSignOut}
              className="block w-full bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white font-medium py-2 px-4 rounded-lg mt-2 text-sm"
            >
              Sign Out
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
