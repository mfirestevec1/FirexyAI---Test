import React from 'react';
import { Message, Sender } from '../types';

interface ChatBubbleProps {
  message: Message;
}

const ChatBubble: React.FC<ChatBubbleProps> = ({ message }) => {
  const isUser = message.sender === Sender.USER;

  const bubbleClasses = isUser
    ? 'bg-indigo-100 text-gray-900 rounded-br-none'
    : 'bg-white text-gray-900 rounded-bl-none border border-gray-200';
  
  const containerClasses = isUser ? 'justify-end' : 'justify-start';
  const borderColor = isUser ? 'border-indigo-200' : 'border-gray-200';


  // Basic markdown parsing for code blocks
  const renderMessage = (text: string) => {
    const parts = text.split(/(```[\s\S]*?```)/g);
    return parts.map((part, index) => {
      if (part.startsWith('```')) {
        const codeBlock = part.replace(/```/g, '');
        const language = codeBlock.match(/^[a-zA-Z]+\n/)?.[0].trim() || '';
        const code = language ? codeBlock.substring(language.length + 1) : codeBlock;
        return (
          <div key={index} className="bg-gray-800 text-white rounded-lg my-2">
            <div className="bg-gray-900 px-4 py-2 rounded-t-lg text-gray-400 text-sm">{language}</div>
            <pre className="p-4 overflow-x-auto"><code className={`language-${language}`}>{code}</code></pre>
          </div>
        );
      }
      return <p key={index} className="whitespace-pre-wrap">{part}</p>;
    });
  };

  return (
    <div className={`flex ${containerClasses} mb-4`}>
      <div className={`max-w-md lg:max-w-3xl px-4 py-3 rounded-2xl shadow-sm ${bubbleClasses}`}>
        {renderMessage(message.text)}
        {message.sources && message.sources.length > 0 && (
            <div className={`mt-3 pt-3 border-t ${borderColor}`}>
              <h4 className="text-sm font-semibold text-gray-600 mb-2">Kaynaklar:</h4>
              <ul className="text-sm space-y-1">
                {message.sources.map((source, index) => (
                  <li key={index} className="flex items-start">
                    <span className="text-gray-500 mr-2">{index + 1}.</span>
                    <a 
                      href={source.uri} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="text-indigo-600 hover:underline break-words"
                      title={source.title}
                    >
                      {source.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
      </div>
    </div>
  );
};

export default ChatBubble;
