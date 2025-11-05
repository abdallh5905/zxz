import React from 'react';
import { Message } from '../types';

interface MessageBubbleProps {
  message: Message;
}

const MessageBubble: React.FC<MessageBubbleProps> = ({ message }) => {
  const isUser = message.sender === 'user';
  const bubbleClasses = isUser
    ? 'bg-indigo-500 text-white rounded-t-xl rounded-bl-xl shadow-md'
    : 'bg-gray-100 text-gray-800 rounded-t-xl rounded-br-xl shadow-md border border-gray-200';

  const alignmentClasses = isUser ? 'items-end' : 'items-start';

  return (
    <div className={`flex flex-col mb-4 ${alignmentClasses}`}>
      <div
        className={`max-w-[75%] md:max-w-[65%] p-3 rounded-lg shadow-md break-words whitespace-pre-wrap ${bubbleClasses}`}
      >
        {message.text}
        {/* Render grounding chunks (sources) for bot messages */}
        {!isUser && message.groundingChunks && message.groundingChunks.length > 0 && (
          <div className="mt-4 pt-4 border-t border-gray-300 text-xs text-gray-600 space-y-2">
            <p className="font-semibold text-gray-700 flex items-center mb-2">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 ml-1">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.19 8.688a4.5 4.5 0 011.242 7.244l-4.5 4.5a4.5 4.5 0 01-6.364-6.364l1.757-1.757m13.35-.622l1.757-1.757a4.5 4.5 0 00-6.364-6.364l-4.5 4.5a4.5 4.5 0 001.242 7.244" />
              </svg>
              مصادر المعلومات:
            </p>
            <ul className="list-disc list-inside space-y-1">
              {message.groundingChunks.map((chunk, index) => (
                // Only render if chunk.web exists and has a uri
                chunk.web && chunk.web.uri && (
                  <li key={index}>
                    <a
                      href={chunk.web.uri}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-indigo-600 hover:text-indigo-800 hover:underline transition duration-200"
                      aria-label={`المصدر: ${chunk.web.title || chunk.web.uri}`}
                    >
                      {/* Use title or hostname if uri exists, otherwise a generic fallback */}
                      {chunk.web.title || new URL(chunk.web.uri).hostname}
                    </a>
                  </li>
                )
              ))}
            </ul>
          </div>
        )}
      </div>
      <div className={`text-xs text-gray-500 mt-1.5 opacity-80 ${isUser ? 'text-right' : 'text-left'}`}>
        {message.timestamp.toLocaleTimeString()}
      </div>
    </div>
  );
};

export default MessageBubble;