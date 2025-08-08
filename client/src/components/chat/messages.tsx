import { useEffect, useRef } from "react";
import { Bot, User } from "lucide-react";
import type { Message } from "@shared/schema";

interface MessagesProps {
  messages: Message[];
  isLoading: boolean;
  onSendSuggestion: (content: string) => void;
}

export function Messages({ messages, isLoading, onSendSuggestion }: MessagesProps) {
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const suggestions = [
    {
      title: "Объясни концепцию",
      subtitle: "машинного обучения простыми словами",
    },
    {
      title: "Напиши код",
      subtitle: "для сортировки массива на Python",
    },
    {
      title: "Расскажи о",
      subtitle: "последних трендах в программировании",
    },
    {
      title: "Помоги решить",
      subtitle: "математическую задачу",
    },
  ];

  if (messages.length === 0 && !isLoading) {
    return (
      <div className="flex-1 overflow-y-auto">
        <div className="flex flex-col items-center justify-center h-full p-8">
          <div className="text-center max-w-md">
            <div className="w-16 h-16 bg-chat-user rounded-full flex items-center justify-center mx-auto mb-4">
              <Bot className="text-white" size={24} />
            </div>
            <h2 className="text-2xl font-semibold mb-2">Добро пожаловать в Локальный AI Чат!</h2>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              Начните разговор с LaMini-Flan-T5. Модель понимает русский язык и работает локально - полная приватность!
            </p>

            {/* Suggestion cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
              {suggestions.map((suggestion, index) => (
                <button
                  key={index}
                  onClick={() => onSendSuggestion(`${suggestion.title.toLowerCase()} ${suggestion.subtitle}`)}
                  className="p-3 text-left border border-gray-200 dark:border-chat-border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                >
                  <div className="font-medium">{suggestion.title}</div>
                  <div className="text-gray-600 dark:text-gray-400">{suggestion.subtitle}</div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto">
      <div className="max-w-3xl mx-auto">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex p-4 ${message.role === "user" ? "justify-end" : "justify-start"}`}
          >
            {message.role === "user" ? (
              <div className="max-w-xs lg:max-w-md bg-chat-user text-white rounded-2xl px-4 py-2">
                <p className="text-sm whitespace-pre-wrap">{message.content}</p>
              </div>
            ) : (
              <div className="flex gap-3 max-w-xs lg:max-w-2xl">
                <div className="w-8 h-8 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center flex-shrink-0">
                  <Bot className="text-gray-600 dark:text-gray-300" size={16} />
                </div>
                <div className="bg-chat-assistant dark:bg-gray-700 rounded-2xl px-4 py-3">
                  <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.content}</p>
                </div>
              </div>
            )}
          </div>
        ))}

        {/* Typing indicator */}
        {isLoading && (
          <div className="flex justify-start p-4">
            <div className="flex gap-3 max-w-xs lg:max-w-2xl">
              <div className="w-8 h-8 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center flex-shrink-0">
                <Bot className="text-gray-600 dark:text-gray-300" size={16} />
              </div>
              <div className="bg-chat-assistant dark:bg-gray-700 rounded-2xl px-4 py-3">
                <div className="flex items-center gap-1">
                  <div className="flex gap-1">
                    <div
                      className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                      style={{ animationDelay: "0ms" }}
                    ></div>
                    <div
                      className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                      style={{ animationDelay: "150ms" }}
                    ></div>
                    <div
                      className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                      style={{ animationDelay: "300ms" }}
                    ></div>
                  </div>
                  <span className="text-xs text-gray-500 ml-2">Llama печатает...</span>
                </div>
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>
    </div>
  );
}
