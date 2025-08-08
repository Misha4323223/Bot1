import { useState, useRef, useEffect } from "react";
import { Send, Loader2, AlertTriangle, X } from "lucide-react";

interface InputAreaProps {
  onSendMessage: (content: string) => void;
  isLoading: boolean;
  error: Error | null;
}

export function InputArea({ onSendMessage, isLoading, error }: InputAreaProps) {
  const [message, setMessage] = useState("");
  const [showError, setShowError] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Show error when it changes
  useEffect(() => {
    if (error) {
      setShowError(true);
    }
  }, [error]);

  // Auto-resize textarea
  const adjustTextareaHeight = () => {
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = "auto";
      const maxHeight = 96; // 4 rows * 24px line height
      textarea.style.height = Math.min(textarea.scrollHeight, maxHeight) + "px";
    }
  };

  useEffect(() => {
    adjustTextareaHeight();
  }, [message]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedMessage = message.trim();
    if (trimmedMessage && !isLoading) {
      onSendMessage(trimmedMessage);
      setMessage("");
      setShowError(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  const canSend = message.trim().length > 0 && !isLoading;

  return (
    <div className="border-t border-gray-200 dark:border-chat-border bg-white dark:bg-chat-bg">
      <div className="max-w-3xl mx-auto p-4">
        {/* Error message */}
        {showError && error && (
          <div className="mb-3">
            <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-3 flex items-center gap-3">
              <AlertTriangle className="text-red-600 dark:text-red-400" size={20} />
              <div className="flex-1">
                <div className="text-sm font-medium text-red-800 dark:text-red-200">Ошибка подключения</div>
                <div className="text-xs text-red-600 dark:text-red-400">
                  Не удалось подключиться к модели Ollama. Проверьте подключение.
                </div>
              </div>
              <button
                onClick={() => setShowError(false)}
                className="text-red-600 dark:text-red-400 hover:text-red-800 dark:hover:text-red-200"
              >
                <X size={16} />
              </button>
            </div>
          </div>
        )}

        {/* Input form */}
        <form onSubmit={handleSubmit} className="flex gap-3">
          <div className="flex-1 relative">
            <textarea
              ref={textareaRef}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Напишите сообщение..."
              rows={1}
              className="w-full p-3 pr-12 border border-gray-300 dark:border-chat-border rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 resize-none focus:outline-none focus:ring-2 focus:ring-chat-user focus:border-transparent"
              disabled={isLoading}
            />

            {/* Send/Loading button */}
            <button
              type="submit"
              disabled={!canSend}
              className={`
                absolute right-2 top-1/2 transform -translate-y-1/2 w-8 h-8 rounded-lg flex items-center justify-center transition-colors
                ${
                  canSend
                    ? "bg-chat-user hover:bg-green-700 text-white"
                    : "bg-gray-400 dark:bg-gray-600 text-white cursor-not-allowed"
                }
              `}
            >
              {isLoading ? <Loader2 className="animate-spin" size={16} /> : <Send size={16} />}
            </button>
          </div>
        </form>

        {/* Footer info */}
        <div className="text-center text-xs text-gray-500 dark:text-gray-400 mt-2">
          FastChat может делать ошибки. Проверяйте важную информацию.
        </div>
      </div>
    </div>
  );
}
