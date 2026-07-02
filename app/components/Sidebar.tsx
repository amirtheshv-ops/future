'use client';

import { Conversation } from '@/lib/types';

export default function Sidebar({
  conversations,
  activeId,
  onSelect,
  onNew,
}: {
  conversations: Conversation[];
  activeId: string | null;
  onSelect: (id: string) => void;
  onNew: () => void;
}) {
  return (
    <div className="w-64 bg-panel h-full flex flex-col p-2 border-r border-white/10">
      <button
        onClick={onNew}
        className="flex items-center gap-2 rounded-lg border border-white/20 px-3 py-2 text-sm hover:bg-white/5 transition mb-2"
      >
        <span className="text-lg leading-none">+</span> New chat
      </button>
      <div className="flex-1 overflow-y-auto space-y-1">
        {conversations.map((c) => (
          <button
            key={c.id}
            onClick={() => onSelect(c.id)}
            className={`w-full text-left truncate px-3 py-2 rounded-lg text-sm transition ${
              c.id === activeId ? 'bg-white/10' : 'hover:bg-white/5'
            }`}
          >
            {c.title || 'New conversation'}
          </button>
        ))}
      </div>
    </div>
  );
}
