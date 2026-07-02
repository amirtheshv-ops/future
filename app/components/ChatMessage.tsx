'use client';

import ReactMarkdown from 'react-markdown';
import { Message } from '@/lib/types';

export default function ChatMessage({ message }: { message: Message }) {
  const isUser = message.role === 'user';
  return (
    <div className={`w-full flex ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div
        className={`max-w-2xl px-4 py-3 rounded-2xl text-sm leading-relaxed ${
          isUser ? 'bg-bubble' : 'bg-transparent'
        }`}
      >
        <div className="markdown-body">
          <ReactMarkdown>{message.content}</ReactMarkdown>
        </div>
      </div>
    </div>
  );
}
