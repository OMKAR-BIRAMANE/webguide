import React from 'react';
import ReactMarkdown from 'react-markdown';
import LoadingSpinner from './LoadingSpinner';
import ErrorMessage from './ErrorMessage';

interface GuidePageProps {
  guide: string | null;
  isLoading: boolean;
  error: string;
  onBack: () => void;
}

const GuidePage: React.FC<GuidePageProps> = ({ guide, isLoading, error, onBack }) => {
  if (isLoading) {
    return <LoadingSpinner text="Generating your personalized guide... this may take a moment." />;
  }

  if (error && !guide) {
    return (
      <div className="text-center">
        <ErrorMessage message={error} />
        <button
          onClick={onBack}
          className="mt-4 bg-sky-500 hover:bg-sky-600 text-white font-bold py-2 px-4 rounded-lg text-sm sm:text-base"
        >
          Go Back
        </button>
      </div>
    );
  }

  return (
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
        Back to Stacks
      </button>
      <article className="prose max-w-none bg-[var(--card-bg)] p-4 sm:p-6 rounded-xl border border-[var(--card-border)]">
        {guide ? (
          <ReactMarkdown
            components={{
              code({ node, inline, className, children, ...props }: { node?: any; inline?: boolean; className?: string; children?: React.ReactNode; [key: string]: any }) {
                return inline ? (
                  <code
                    className="bg-[var(--card-hover)] text-[var(--foreground)] rounded px-1 py-0.5 text-sm sm:text-base"
                    {...props}
                  >
                    {children}
                  </code>
                ) : (
                  <pre className="bg-[var(--code-bg)] p-4 rounded-lg my-4 overflow-x-auto text-sm sm:text-base">
                    <code className="text-[var(--foreground)]" {...props}>
                      {children}
                    </code>
                  </pre>
                );
              },
              h1: (props) => <h1 className="text-2xl sm:text-3xl font-bold mb-4" {...props}>{props.children}</h1>,
              h2: (props) => <h2 className="text-xl sm:text-2xl font-semibold mb-3" {...props}>{props.children}</h2>,
              p: (props) => <p className="text-sm sm:text-base mb-4" {...props}>{props.children}</p>,
              ul: (props) => <ul className="list-disc list-inside mb-4 text-sm sm:text-base" {...props}>{props.children}</ul>,
              li: (props) => <li className="mb-2" {...props}>{props.children}</li>,
            }}
          >
            {guide}
          </ReactMarkdown>
        ) : (
          <p className="text-[var(--text-muted)] text-sm sm:text-base">No guide available.</p>
        )}
      </article>
    </div>
  );
};

export default GuidePage;
