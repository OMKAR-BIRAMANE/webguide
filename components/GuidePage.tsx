import React from 'react';
import ErrorMessage from './ErrorMessage';
import LoadingSpinner from './LoadingSpinner';

interface GuidePageProps {
  guide: string | null;
  isLoading: boolean;
  error: string;
  onBack: () => void;
}

const GuidePage: React.FC<GuidePageProps> = ({ guide, isLoading, error, onBack }) => {
  if (isLoading) {
    return <div><LoadingSpinner text="Generating your personalized guide... this may take a moment." /></div>;
  }

  if (error && !guide) {
    return (
      <div className="text-center">
        <ErrorMessage message={error} />
        <button onClick={onBack} className="mt-4 bg-sky-500 hover:bg-sky-600 text-white font-bold py-2 px-4 rounded-lg">
          Go Back
        </button>
      </div>
    );
  }

  const renderMarkdown = (text: string | null) => {
    if (!text) return null;

    const lines = text.split('\n');
    const elements: React.ReactElement[] = [];
    let inCodeBlock = false;
    let codeBlockContent = '';

    for (let i = 0; i < lines.length; i++) {
      let line = lines[i];

      if (line.startsWith('```')) {
        if (inCodeBlock) {
          elements.push(
            <pre key={`code-${i}`} className="bg-slate-950 p-4 rounded-lg my-4 overflow-x-auto">
              <code className="text-sm text-yellow-300">{codeBlockContent}</code>
            </pre>
          );
          codeBlockContent = '';
        }
        inCodeBlock = !inCodeBlock;
        continue;
      }

      if (inCodeBlock) {
        codeBlockContent += line + '\n';
        continue;
      }

      if (line.startsWith('### ')) {
        elements.push(
          <h3 key={i} className="text-2xl font-bold mt-6 mb-3 text-sky-400">
            {line.substring(4)}
          </h3>
        );
        continue;
      }
      if (line.startsWith('## ')) {
        elements.push(
          <h2 key={i} className="text-3xl font-bold mt-8 mb-4 text-sky-300">
            {line.substring(3)}
          </h2>
        );
        continue;
      }
      if (line.startsWith('# ')) {
        elements.push(
          <h1 key={i} className="text-4xl font-bold mt-10 mb-5 text-sky-200">
            {line.substring(2)}
          </h1>
        );
        continue;
      }

      line = line.replace(/\*\*(.*?)\*\*/g, '<strong class="font-bold text-slate-200">$1</strong>');
      line = line.replace(/`(.*?)`/g, '<code class="bg-slate-700 text-yellow-400 rounded px-1 py-0.5 text-sm">$1</code>');

      if (line.startsWith('* ')) {
        elements.push(<li key={i} className="ml-5 list-disc" dangerouslySetInnerHTML={{ __html: line.substring(2) }} />);
        continue;
      }
      if (/^\d+\.\s/.test(line)) {
        elements.push(
          <li key={i} className="ml-5 list-decimal" dangerouslySetInnerHTML={{ __html: line.replace(/^\d+\.\s/, '') }} />
        );
        continue;
      }

      if (line.trim() !== '') {
        elements.push(<p key={i} className="my-2 leading-relaxed" dangerouslySetInnerHTML={{ __html: line }} />);
      }
    }
    return elements;
  };

  return (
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
        Back to Stacks
      </button>
      <article className="prose prose-invert max-w-none bg-slate-800 p-6 sm:p-8 rounded-xl border border-slate-700">
        {renderMarkdown(guide)}
      </article>
    </div>
  );
};

export default GuidePage;