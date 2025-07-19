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
  <div>
    <h2 className="text-3xl font-bold text-center mb-2 text-slate-100">What do you want to build?</h2>
    <p className="text-center text-slate-400 mb-8">Select a project type to get started.</p>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {TOPICS.map((topic) => (
        <button
          key={topic.title}
          onClick={() => onSelect(topic)}
          className="bg-slate-800 p-6 rounded-xl text-left hover:bg-slate-700 hover:-translate-y-1 transition-all duration-300 shadow-lg border border-slate-700"
        >
          <div className="text-4xl mb-3">{topic.icon}</div>
          <h3 className="text-xl font-bold text-sky-400">{topic.title}</h3>
          <p className="text-slate-400 mt-1">{topic.description}</p>
        </button>
      ))}
    </div>
  </div>
);

export default TopicSelectionPage;