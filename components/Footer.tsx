import React, { useState, useEffect } from 'react';
import { auth } from '../lib/firebase';
import { onAuthStateChanged } from 'firebase/auth';

const Footer: React.FC = () => {
  const [currentUserId, setCurrentUserId] = useState('Not signed in');

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setCurrentUserId(user.uid);
      } else {
        setCurrentUserId('Not signed in');
      }
    });
    return () => unsubscribe();
  }, []);

  return (
    <footer className="text-center mt-12 text-[var(--text-muted)] text-sm">
      <p>This is the one to go app guide follow our github for more such exiting projects.</p>
      <p>Your User ID: {currentUserId}</p>
    </footer>
  );
};

export default Footer;