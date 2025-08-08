import { Plus, Bot } from "lucide-react";
import type { Chat } from "@shared/schema";

interface SidebarProps {
  chats: Chat[];
  currentChatId: string | null;
  onSelectChat: (chatId: string) => void;
  onNewChat: () => void;
}

export function Sidebar({ chats, currentChatId, onSelectChat, onNewChat }: SidebarProps) {
  return (
    <>
      {/* Header */}
      <div className="p-4 border-b border-gray-200 dark:border-chat-border">
        <button
          onClick={onNewChat}
          className="w-full flex items-center justify-center gap-2 px-3 py-2 text-sm font-medium text-white bg-transparent border border-gray-300 dark:border-chat-border rounded-md hover:bg-gray-800 dark:hover:bg-gray-700 transition-colors"
        >
          <Plus size={16} />
          <span>Новый чат</span>
        </button>
      </div>

      {/* Chat history */}
      <div className="flex-1 overflow-y-auto p-2">
        {chats.map((chat) => (
          <div key={chat.id} className="mb-1">
            <button
              onClick={() => onSelectChat(chat.id)}
              className={`
                w-full text-left px-3 py-2 text-sm rounded-md transition-colors truncate
                ${
                  currentChatId === chat.id
                    ? "bg-gray-800 dark:bg-gray-700 text-white"
                    : "text-gray-300 hover:bg-gray-800 dark:hover:bg-gray-700"
                }
              `}
              title={chat.title}
            >
              {chat.title}
            </button>
          </div>
        ))}
      </div>

      {/* Model info */}
      <div className="p-4 border-t border-gray-200 dark:border-chat-border">
        <div className="text-xs text-gray-400 space-y-1">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span>LaMini-Flan-T5 (Русский)</span>
          </div>
          <div>Локально • Полная приватность</div>
        </div>
      </div>
    </>
  );
}
