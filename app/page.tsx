'use client';

import { useState, useRef, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import Sidebar from './components/Sidebar';
import ChatMessage from './components/ChatMessage';
import { Conversation, Message } from '@/lib/types';

export default function Home() {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [input, setInput] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  const active = conversations.find((c) => c.id === activeId) || null;

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [active?.messages]);

  function newConversation() {
    const conv: Conversation = { id: uuidv4(), title: '', messages: [] };
    setConversations((prev) => [conv, ...prev]);
    setActiveId(conv.id);
  }

  async function sendMessage() {
    if (!input.trim() || isStreaming) return;

    let convId = activeId;
    let convList = conversations;

    if (!convId) {
      const conv: Conversation = { id: uuidv4(), title: '', messages: [] };
      convList = [conv, ...conversations];
      convId = conv.id;
      setConversations(convList);
      setActiveId(convId);
    }

    const userMsg: Message = { id: uuidv4(), role: 'user', content: input };
    const assistantMsg: Message = { id: uuidv4(), role: 'assistant', content: '' };
    const userText = input;
    setInput('');

    setConversations((prev) =>
      prev.map((c) =>
        c.id === convId
          ? {
              ...c,
              title: c.title || userText.slice(0, 40),
              messages: [...c.messages, userMsg, assistantMsg],
            }
          : c
      )
    );

    setIsStreaming(true);

    try {
      const history = [
        ...(convList.find((c) => c.id === convId)?.messages || []),
        userMsg,
      ].map((m) => ({ role: m.role, content: m.content }));

      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: history }),
      });

      if (!res.body) throw new Error('No response body');

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let accumulated = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        accumulated += decoder.decode(value, { stream: true });

        setConversations((prev) =>
          prev.map((c) =>
            c.id === convId
              ? {
                  ...c,
                  messages: c.messages.map((m) =>
                    m.id === assistantMsg.id ? { ...m, content: accumulated } : m
                  ),
                }
              : c
          )
        );
      }
    } catch (err) {
      setConversations((prev) =>
        prev.map((c) =>
          c.id === convId
            ? {
                ...c,
                messages: c.messages.map((m) =>
                  m.id === assistantMsg.id
                    ? { ...m, content: 'Error: failed to get a response.' }
                    : m
                ),
              }
            : c
        )
      );
    } finally {
      setIsStreaming(false);
    }
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  }

  return (
    <div className="flex h-screen">
      <Sidebar
        conversations={conversations}
        activeId={activeId}
        onSelect={setActiveId}
        onNew={newConversation}
      />
      <div className="flex-1 flex flex-col bg-panel2">
        <div className="flex-1 overflow-y-auto px-4 py-6 space-y-4">
          {!active || active.messages.length === 0 ? (
            <div className="h-full flex items-center justify-center text-gray-400 text-2xl font-medium">
              What can I help with?
            </div>
          ) : (
            <div className="max-w-3xl mx-auto space-y-6">
              {active.messages.map((m) => (
                <ChatMessage key={m.id} message={m} />
              ))}
              <div ref={bottomRef} />
            </div>
          )}
        </div>

        <div className="p-4">
          <div className="max-w-3xl mx-auto flex items-end gap-2 bg-bubble rounded-2xl px-4 py-3">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              rows={1}
              placeholder="Message ChatClone..."
              className="flex-1 bg-transparent resize-none outline-none text-sm max-h-40"
            />
            <button
              onClick={sendMessage}
              disabled={isStreaming || !input.trim()}
              className="rounded-lg bg-white text-black px-3 py-1.5 text-sm font-medium disabled:opacity-30"
            >
              Send
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
