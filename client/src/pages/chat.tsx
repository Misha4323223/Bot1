import { useState, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import type { Chat, Message } from "@shared/schema";
import { Sidebar } from "@/components/chat/sidebar";
import { Messages } from "@/components/chat/messages";
import { InputArea } from "@/components/chat/input-area";
import { useIsMobile } from "@/hooks/use-mobile";
import { Menu } from "lucide-react";

export default function ChatPage() {
  const [currentChatId, setCurrentChatId] = useState<string | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const isMobile = useIsMobile();
  const queryClient = useQueryClient();

  // Fetch chats
  const { data: chats = [] } = useQuery<Chat[]>({
    queryKey: ["/api/chats"],
    refetchOnWindowFocus: false,
  });

  // Fetch messages for current chat
  const { data: messages = [], isLoading: messagesLoading } = useQuery<Message[]>({
    queryKey: ["/api/chats", currentChatId, "messages"],
    enabled: !!currentChatId,
    refetchOnWindowFocus: false,
  });

  // Send message mutation
  const sendMessageMutation = useMutation({
    mutationFn: async (data: { content: string; chatId?: string }) => {
      const response = await apiRequest("POST", "/api/messages", data);
      return response.json();
    },
    onSuccess: (data) => {
      if (data.chatId) {
        setCurrentChatId(data.chatId);
        // Invalidate and refetch
        queryClient.invalidateQueries({ queryKey: ["/api/chats"] });
        queryClient.invalidateQueries({ queryKey: ["/api/chats", data.chatId, "messages"] });
      }
    },
  });

  // Auto-close sidebar on mobile when chat is selected
  useEffect(() => {
    if (isMobile && currentChatId) {
      setSidebarOpen(false);
    }
  }, [currentChatId, isMobile]);

  const handleNewChat = () => {
    setCurrentChatId(null);
    if (isMobile) {
      setSidebarOpen(false);
    }
  };

  const handleSendMessage = (content: string) => {
    sendMessageMutation.mutate({
      content,
      chatId: currentChatId || undefined,
    });
  };

  const handleSelectChat = (chatId: string) => {
    setCurrentChatId(chatId);
  };

  return (
    <div className="flex h-screen bg-white dark:bg-chat-bg text-gray-800 dark:text-white overflow-hidden">
      {/* Sidebar */}
      <div
        className={`
          ${isMobile ? "fixed inset-y-0 left-0 z-50" : "relative"}
          ${isMobile && !sidebarOpen ? "-translate-x-full" : "translate-x-0"}
          w-64 bg-gray-900 dark:bg-chat-sidebar border-r border-gray-200 dark:border-chat-border
          transition-transform duration-300 ease-in-out
          ${!isMobile ? "flex" : ""}
          flex-col
        `}
      >
        <Sidebar
          chats={chats}
          currentChatId={currentChatId}
          onSelectChat={handleSelectChat}
          onNewChat={handleNewChat}
        />
      </div>

      {/* Mobile overlay */}
      {isMobile && sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Mobile header */}
        {isMobile && (
          <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-chat-border bg-white dark:bg-chat-bg">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 text-gray-600 dark:text-gray-300"
            >
              <Menu size={20} />
            </button>
            <h1 className="font-semibold text-lg">Чат с Llama 3.2</h1>
            <button
              onClick={handleNewChat}
              className="p-2 text-gray-600 dark:text-gray-300"
            >
              <i className="fas fa-plus"></i>
            </button>
          </div>
        )}

        {/* Messages */}
        <Messages
          messages={messages}
          isLoading={messagesLoading || sendMessageMutation.isPending}
          onSendSuggestion={handleSendMessage}
        />

        {/* Input area */}
        <InputArea
          onSendMessage={handleSendMessage}
          isLoading={sendMessageMutation.isPending}
          error={sendMessageMutation.error}
        />
      </div>
    </div>
  );
}
