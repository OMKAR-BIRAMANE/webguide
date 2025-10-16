import React from 'react';

interface Topic {
  title: string;
  description: string;
  icon: string;
}

interface TopicSelectionPageProps {
  onSelect: (topic: Topic) => void;
}

const TOPICS: Topic[] = [
  { title: 'E-commerce Store', description: 'Sell products directly to customers.', icon: '🛒' },
  { title: 'Blog / Personal Website', description: 'Publish articles and share information.', icon: '✍️' },
  { title: 'Project Management Tool', description: 'Organize tasks and track progress.', icon: '📋' },
  { title: 'Portfolio Website', description: 'Showcase your work and skills.', icon: '🎨' },
  { title: 'Social Network', description: 'Connect with others and share updates.', icon: '👥' },
  { title: 'Job Board', description: 'List job openings for candidates to apply.', icon: '💼' },
];

const TopicSelectionPage: React.FC<TopicSelectionPageProps> = ({ onSelect }) => (
  <div className="space-y-6">
    <h2 className="text-2xl sm:text-3xl font-bold text-center text-[var(--foreground)]">What do you want to build?</h2>
    <p className="text-center text-[var(--text-muted)] text-sm sm:text-base">Select a project type to get started.</p>
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
      {TOPICS.map((topic) => (
        <button
          key={topic.title}
          onClick={() => onSelect(topic)}
          className="bg-[var(--card-bg)] p-4 sm:p-6 rounded-xl text-left hover:bg-[var(--card-hover)] hover:-translate-y-1 transition-all duration-300 shadow-lg border border-[var(--card-border)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
        >
          <div className="text-3xl sm:text-4xl mb-3">{topic.icon}</div>
          <h3 className="text-lg sm:text-xl font-bold text-[var(--accent)]">{topic.title}</h3>
          <p className="text-[var(--text-muted)] mt-1 text-sm sm:text-base">{topic.description}</p>
        </button>
      ))}
    </div>
  </div>
);

export default TopicSelectionPage;
