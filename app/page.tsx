"use client";

import React, { useState, useEffect } from 'react';
import { auth, db } from '../lib/firebase';
import { signInWithCustomToken, signInAnonymously, onAuthStateChanged, signOut, User as FirebaseUser } from 'firebase/auth';
import { collection, addDoc } from 'firebase/firestore';
import Header from '../components/Header';
import AuthPage from '../components/AuthPage';
import TopicSelectionPage from '../components/TopicSelectionPage';
import StackSelectionPage from '../components/StackSelectionPage';
import GuidePage from '../components/GuidePage';
import ErrorMessage from '../components/ErrorMessage';
import LoadingSpinner from '../components/LoadingSpinner';

interface Topic {
  title: string;
  description: string;
  icon: string;
}

interface Stack {
  name: string;
  logo: string;
}

interface User {
  uid: string;
}

interface GeminiResponse {
  candidates?: Array<{
    content: {
      parts: Array<{ text: string }>;
    };
  }>;
}

const APP_ID = process.env.NEXT_PUBLIC_APP_ID || 'default-app-id';
const MAX_RETRIES = 3;

export default function HomePage() {
  const [page, setPage] = useState<'loading' | 'auth' | 'topics' | 'stack' | 'guide'>('loading');
  const [user, setUser] = useState<User | null>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState<Topic | null>(null);
  const [selectedStack, setSelectedStack] = useState<Stack | null>(null);
  const [guide, setGuide] = useState<string | null>(null);
  const [theme, setTheme] = useState('dark');

  useEffect(() => {
    const authSignIn = async () => {
      try {
        const initialAuthToken = process.env.NEXT_PUBLIC_INITIAL_AUTH_TOKEN;
        if (initialAuthToken) {
          await signInWithCustomToken(auth, initialAuthToken);
        } else {
          await signInAnonymously(auth);
        }
      } catch (err: unknown) {
        const error = err as { code?: string; message: string };
        console.error("Authentication sign-in error:", error);
        setError("Failed to authenticate. Please refresh the page or try again later.");
      }
    };

    const unsubscribe = onAuthStateChanged(auth, (currentUser: FirebaseUser | null) => {
      if (currentUser) {
        setUser({ uid: currentUser.uid });
        setPage('topics');
      } else {
        setUser(null);
        setPage('auth');
      }
    });

    authSignIn();

    const savedTheme = localStorage.getItem('theme') || 'dark';
    setTheme(savedTheme);
    document.documentElement.setAttribute('data-theme', savedTheme);

    return () => unsubscribe();
  }, []);

  const handleSignOut = async () => {
    try {
      await signOut(auth);
      setSelectedTopic(null);
      setSelectedStack(null);
      setGuide(null);
      setPage('auth');
    } catch (err: unknown) {
      const error = err as { message: string };
      console.error("Sign out error:", error);
      setError("Failed to sign out. Please try again.");
    }
  };

  const handleTopicSelect = (topic: Topic) => {
    setSelectedTopic(topic);
    setPage('stack');
  };

  const handleStackSelect = (stack: Stack) => {
    setSelectedStack(stack);
    if (selectedTopic) {
      generateGuide(selectedTopic, stack);
    }
    setPage('guide');
  };

  const handleBack = () => {
    if (page === 'guide') {
      setPage('stack');
      setGuide(null);
    } else if (page === 'stack') {
      setPage('topics');
    }
  };

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
  };

  const generateGuide = async (topic: Topic, stack: Stack) => {
    setLoading(true);
    setError('');
    setGuide(null);

    const prompt = `
      Create a detailed, step-by-step guide for building a "${topic.title}" web application using the "${stack.name}" tech stack.
      The guide should be structured for a beginner to intermediate developer.
      Please provide the following sections in Markdown format:
      1. **Project Setup & Structure:**
         * List the necessary command-line commands to initialize the project (e.g., create-next-app, vite).
         * Show a recommended folder and file structure using a tree format. Explain the purpose of key files and folders.
      2. **Installation of Dependencies:**
         * Provide the exact commands to install all required libraries and dependencies for the chosen stack (e.g., npm install, yarn add).
      3. **Core Feature Implementation Flow:**
         * Outline the logical steps to build the application's core features. For example, for an e-commerce site: "1. Set up product pages. 2. Implement a shopping cart. 3. Create the checkout process."
      4. **Starter Code Templates:**
         * Provide a simple but complete code snippet for a key component. For example, for a blog, provide the code for the main 'BlogPost' component. The code should be in the language of the chosen stack (e.g., React with JSX for Next.js/Vite).
      Format the entire output as a single Markdown block.
    `;

    const chatHistory = [{ role: "user", parts: [{ text: prompt }] }];
    let retries = 0;
    while (retries < MAX_RETRIES) {
      try {
        const payload = { contents: chatHistory };
        const apiKey = process.env.NEXT_PUBLIC_GEMINI_API_KEY || '';
        if (!apiKey) {
          throw new Error("Gemini API key is missing.");
        }
        const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`;

        const response = await fetch(apiUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });

        if (!response.ok) {
          throw new Error(`API request failed with status ${response.status}`);
        }

        const result: GeminiResponse = await response.json();

        if (
          result.candidates &&
          result.candidates.length > 0 &&
          result.candidates[0].content &&
          result.candidates[0].content.parts &&
          result.candidates[0].content.parts.length > 0
        ) {
          const generatedText = result.candidates[0].content.parts[0].text;
          setGuide(generatedText);
          if (user) {
            const guideData = {
              userId: user.uid,
              topic: topic.title,
              stack: stack.name,
              guide: generatedText,
              createdAt: new Date(),
            };
            await addDoc(collection(db, `/artifacts/${APP_ID}/public/data/guides`), guideData);
          }
          break;
        } else {
          throw new Error("Invalid response structure from API.");
        }
      } catch (err: unknown) {
        retries++;
        const error = err as { message: string };
        console.error(`Error generating guide (attempt ${retries}):`, error);
        if (retries === MAX_RETRIES) {
          setError("Failed to generate guide after multiple attempts. Please try again later.");
        }
        await new Promise((resolve) => setTimeout(resolve, 1000));
      }
    }
    setLoading(false);
  };

  const renderPage = () => {
    switch (page) {
      case 'loading':
        return <LoadingSpinner />;
      case 'auth':
        return <AuthPage setError={setError} />;
      case 'topics':
        return <TopicSelectionPage onSelect={handleTopicSelect} />;
      case 'stack':
        return <StackSelectionPage onSelect={handleStackSelect} onBack={handleBack} />;
      case 'guide':
        return <GuidePage guide={guide} isLoading={loading} error={error} onBack={handleBack} />;
      default:
        return <AuthPage setError={setError} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row">
      {user && (
        <aside className="lg:w-64 bg-[var(--card-bg)] border-r border-[var(--card-border)] p-4 hidden lg:block">
          <h2 className="text-lg font-semibold text-[var(--foreground)] mb-4">Navigation</h2>
          <nav className="space-y-2">
            <button
              onClick={() => {
                setPage('topics');
                setSelectedTopic(null);
                setSelectedStack(null);
                setGuide(null);
              }}
              className={`w-full text-left px-4 py-2 rounded-lg text-sm font-medium ${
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
                }}
                className={`w-full text-left px-4 py-2 rounded-lg text-sm font-medium ${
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
                onClick={() => setPage('guide')}
                className={`w-full text-left px-4 py-2 rounded-lg text-sm font-medium ${
                  page === 'guide'
                    ? 'bg-[var(--accent)] text-white'
                    : 'text-[var(--text-muted)] hover:bg-[var(--card-border)]'
                }`}
              >
                View Guide
              </button>
            )}
          </nav>
        </aside>
      )}
      <div className="flex-1 flex flex-col">
        <Header user={user} onSignOut={handleSignOut} toggleTheme={toggleTheme} theme={theme} />
        <main className="flex-1 container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl py-6 sm:py-8">
          {error && <ErrorMessage message={error} />}
          {renderPage()}
        </main>
      </div>
    </div>
  );
}
