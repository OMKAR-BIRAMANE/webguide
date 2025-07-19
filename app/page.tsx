"use client";

import React, { useState, useEffect } from 'react';
import { auth } from '../lib/firebase';
import { signInWithCustomToken, signInAnonymously, onAuthStateChanged, signOut, User } from 'firebase/auth';
import { db } from '../lib/firebase';
import { collection, addDoc } from 'firebase/firestore';
import Header from '../components/Header';
import AuthPage from '../components/AuthPage';
import TopicSelectionPage from '../components/TopicSelectionPage';
import StackSelectionPage from '../components/StackSelectionPage';
import GuidePage from '../components/GuidePage';
import Footer from '../components/Footer';
import ErrorMessage from '../components/ErrorMessage';
import LoadingSpinner from '../components/LoadingSpinner';

export default function HomePage() {
  const [page, setPage] = useState('loading');
  const [user, setUser] = useState<User | null>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState<Topic | null>(null);
  const [selectedStack, setSelectedStack] = useState<Stack | null>(null);
  const [guide, setGuide] = useState(null);

  const appId = process.env.NEXT_PUBLIC_APP_ID || 'default-app-id';

  useEffect(() => {
    const authSignIn = async () => {
      try {
        const initialAuthToken = (typeof window !== 'undefined' && (window as any).__initial_auth_token) ? (window as any).__initial_auth_token : null;
        if (initialAuthToken) {
          await signInWithCustomToken(auth, initialAuthToken);
        } else {
          await signInAnonymously(auth);
        }
      } catch (err) {
        console.error("Authentication sign-in error:", err);
        setError("Failed to authenticate. Please refresh the page.");
      }
    };

    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
        setPage('topics');
      } else {
        setUser(null);
        setPage('auth');
      }
    });

    authSignIn();

    return () => unsubscribe();
  }, []);

  const handleSignOut = async () => {
    try {
      await signOut(auth);
      setSelectedTopic(null);
      setSelectedStack(null);
      setGuide(null);
      setPage('auth');
    } catch (err) {
      console.error("Sign out error:", err);
      setError("Failed to sign out.");
    }
  };

  interface Topic {
    title: string;
    [key: string]: any;
  }

  interface Stack {
    name: string;
    [key: string]: any;
  }

  const handleTopicSelect = (topic: Topic): void => {
    setSelectedTopic(topic);
    setPage('stack');
  };

  interface HandleStackSelectProps {
    stack: Stack;
  }

  const handleStackSelect = (stack: Stack): void => {
    setSelectedStack(stack);
    generateGuide(selectedTopic as Topic, stack);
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

    try {
      let chatHistory = [{ role: "user", parts: [{ text: prompt }] }];
      const payload = { contents: chatHistory };
      const apiKey = process.env.NEXT_PUBLIC_GEMINI_API_KEY || '';
      const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`;

      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error(`API request failed with status ${response.status}`);
      }

      const result = await response.json();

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
          const userId = user.uid;
          const guideData = {
            userId: userId,
            topic: topic.title,
            stack: stack.name,
            guide: generatedText,
            createdAt: new Date(),
          };
          await addDoc(collection(db, `/artifacts/${appId}/public/data/guides`), guideData);
        }
      } else {
        throw new Error("Invalid response structure from API.");
      }
    } catch (err) {
      console.error("Error generating guide:", err);
      setError("Sorry, we couldn't generate the guide. Please try again.");
    } finally {
      setLoading(false);
    }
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
    <div className="bg-slate-900 text-white min-h-screen font-sans p-4 sm:p-6 md:p-8">
      <div className="max-w-4xl mx-auto">
        <Header user={user} onSignOut={handleSignOut} />
        <main className="mt-8">
          {error && <ErrorMessage message={error} />}
          {renderPage()}
        </main>
        <Footer />
      </div>
    </div>
  );
}