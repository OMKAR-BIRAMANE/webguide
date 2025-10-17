import React from 'react';

interface ErrorMessageProps {
  message: string;
}

const ErrorMessage: React.FC<ErrorMessageProps> = ({ message }) => (
  <div className="bg-red-900 border border-red-700 text-red-200 px-4 py-3 rounded-lg mb-4 sm:mb-6 text-sm sm:text-base">
    <strong className="font-bold">Error: </strong>
    <span>{message}</span>
  </div>
);

export default ErrorMessage;