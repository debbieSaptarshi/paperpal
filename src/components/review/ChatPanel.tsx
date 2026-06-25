"use client";

import { useState, useRef, useEffect } from "react";
import {
  Send,
  Copy,
  ThumbsUp,
  ThumbsDown,
  ChevronDown,
  ChevronUp,
  LayoutGrid,
  NotepadText,
  Check,
} from "lucide-react";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  sources?: number;
  followUpQuestions?: string[];
  typing?: boolean;
}

interface ChatPanelProps {
  messages: ChatMessage[];
  questionsLeft: number;
  totalQuestions: number;
  sourcesCount: number;
  wordsUsed?: number;
  wordsLimit?: number;
  onSendMessage?: (message: string) => void;
  onAddNote?: (content: string) => void;
}

const SUGGESTED_QUESTIONS = [
  "What are the main arguments made in this study?",
  "Provide a summary of the Discussion section",
  "Describe the significance/implications of the study",
  "What are the premises/assumptions made, if any?",
  "What are the key concepts and definitions mentioned?",
  "What are the strengths of this study?",
  "What are the weaknesses of this study?",
];

export default function ChatPanel({
  messages,
  questionsLeft,
  totalQuestions,
  sourcesCount,
  wordsUsed,
  wordsLimit,
  onSendMessage,
  onAddNote,
}: ChatPanelProps) {
  const [inputValue, setInputValue] = useState("");
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim()) {
      onSendMessage?.(inputValue.trim());
      setInputValue("");
    }
  };

  const handleQuestionClick = (question: string) => {
    onSendMessage?.(question);
  };

  return (
    <div className="flex-1 flex flex-col h-full min-w-0">
      {/* Chat header */}
      <div className="flex items-center justify-between px-6 py-3 border-b border-gray-7 shrink-0">
        <h2 className="font-[var(--font-ibm-plex-sans)] font-semibold text-base text-gray-12">
          Chat
        </h2>
        <span className="bg-[#EEF2FF] text-blue-11 text-xs font-inter font-medium px-3 py-1 rounded-full">
          {questionsLeft}/{totalQuestions} Prime questions left
        </span>
      </div>

      {/* Chat content */}
      <div className="flex-1 overflow-y-auto px-6 py-6">
        {messages.length === 0 ? (
          <EmptyState
            questions={SUGGESTED_QUESTIONS}
            onQuestionClick={handleQuestionClick}
          />
        ) : (
          <div className="flex flex-col gap-6 max-w-[700px] mx-auto">
            {messages.map((msg) => (
              <MessageBubble
                key={msg.id}
                message={msg}
                onQuestionClick={handleQuestionClick}
                onAddNote={onAddNote}
              />
            ))}
            <div ref={chatEndRef} />
          </div>
        )}
      </div>

      {/* Input area */}
      <div className="px-6 pb-4 shrink-0">
        <form onSubmit={handleSubmit} className="relative">
          <div className="border border-gray-7 rounded-xl focus-within:border-blue-border focus-within:shadow-[0px_0px_6px_rgba(94,153,255,0.2)] transition-all">
            <textarea
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Ask any question..."
              className="w-full px-4 pt-3 pb-10 rounded-xl resize-none outline-none font-[var(--font-ibm-plex-sans)] text-sm text-gray-12 placeholder:text-gray-9 min-h-[80px]"
              rows={2}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleSubmit(e);
                }
              }}
            />
            <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between">
              <span className="text-xs font-inter text-blue-11">
                {wordsUsed !== undefined
                  ? `${wordsUsed}/${wordsLimit} AI words used today.`
                  : `${questionsLeft}/${totalQuestions} Prime questions left`}
              </span>
              <div className="flex items-center gap-2">
                <span className="text-xs font-inter text-gray-11">
                  {sourcesCount} Sources
                </span>
                <button
                  type="submit"
                  disabled={!inputValue.trim()}
                  className={`p-1.5 rounded-lg transition-colors ${
                    inputValue.trim()
                      ? "bg-blue-11 hover:bg-[#163f9e] cursor-pointer"
                      : "bg-blue-11/40 cursor-not-allowed"
                  }`}
                >
                  <Send className="w-3.5 h-3.5 text-white" />
                </button>
              </div>
            </div>
          </div>
        </form>
        <p className="text-center text-xs text-gray-9 mt-3 font-inter">
          AI content should always be reviewed ⓘ
        </p>
      </div>
    </div>
  );
}

function EmptyState({
  questions,
  onQuestionClick,
}: {
  questions: string[];
  onQuestionClick: (q: string) => void;
}) {
  return (
    <div className="flex flex-col items-start justify-center h-full max-w-[520px] mx-auto">
      <h3 className="font-[var(--font-ibm-plex-sans)] font-semibold text-base text-blue-11 mb-4">
        Questions you can try :
      </h3>
      <div className="flex flex-col gap-2">
        {questions.map((q, i) => (
          <button
            key={i}
            onClick={() => onQuestionClick(q)}
            className="text-left font-[var(--font-ibm-plex-sans)] text-sm text-gray-12 py-1.5 hover:text-blue-11 transition-colors cursor-pointer"
          >
            {q}
          </button>
        ))}
      </div>
      <button className="flex items-center gap-2 mt-4 text-blue-11 font-inter font-medium text-sm hover:underline cursor-pointer">
        <LayoutGrid className="w-4 h-4" />
        More Ideas
      </button>
    </div>
  );
}

function MessageBubble({
  message,
  onQuestionClick,
  onAddNote,
}: {
  message: ChatMessage;
  onQuestionClick: (q: string) => void;
  onAddNote?: (content: string) => void;
}) {
  const [copied, setCopied] = useState(false);
  const [liked, setLiked] = useState<"up" | "down" | null>(null);
  const [addedToNotes, setAddedToNotes] = useState(false);

  if (message.typing) {
    return (
      <div className="flex items-center gap-2">
        <svg width="18" height="18" viewBox="0 0 32 32" fill="none">
          <rect width="32" height="32" rx="8" fill="#1B4DC0" />
          <path d="M8 16C8 11.5817 11.5817 8 16 8V8C20.4183 8 24 11.5817 24 16V24H16C11.5817 24 8 20.4183 8 16V16Z" fill="white" />
        </svg>
        <div className="flex gap-1">
          <span className="w-2 h-2 bg-blue-11 rounded-full animate-bounce [animation-delay:0ms]" />
          <span className="w-2 h-2 bg-blue-11 rounded-full animate-bounce [animation-delay:150ms]" />
          <span className="w-2 h-2 bg-blue-11 rounded-full animate-bounce [animation-delay:300ms]" />
        </div>
      </div>
    );
  }

  if (message.role === "user") {
    return (
      <div className="flex justify-end">
        <div className="bg-[#EEF2FF] rounded-xl px-4 py-2.5 max-w-[80%]">
          <p className="font-[var(--font-ibm-plex-sans)] text-sm text-blue-11">
            {message.content}
          </p>
        </div>
      </div>
    );
  }

  const handleCopy = async () => {
    await navigator.clipboard.writeText(message.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleAddToNotes = () => {
    onAddNote?.(message.content);
    setAddedToNotes(true);
    setTimeout(() => setAddedToNotes(false), 2000);
  };

  return (
    <div className="flex flex-col gap-3">
      {/* AI badge */}
      <div className="flex items-center gap-2">
        <svg width="18" height="18" viewBox="0 0 32 32" fill="none">
          <rect width="32" height="32" rx="8" fill="#1B4DC0" />
          <path d="M8 16C8 11.5817 11.5817 8 16 8V8C20.4183 8 24 11.5817 24 16V24H16C11.5817 24 8 20.4183 8 16V16Z" fill="white" />
        </svg>
        <span className="font-inter font-semibold text-sm text-blue-11">Paperpal AI</span>
        <span className="bg-[#F59E0B] text-white text-[10px] font-bold px-2 py-0.5 rounded">
          PRIME
        </span>
      </div>

      {/* Response content */}
      <p className="font-[var(--font-ibm-plex-sans)] text-sm text-gray-12 leading-6">
        {message.content}
      </p>

      {/* Sources */}
      {message.sources && (
        <button className="text-blue-11 text-sm font-inter hover:underline self-start cursor-pointer">
          {message.sources} sources
        </button>
      )}

      {/* Divider */}
      <hr className="border-gray-7" />

      {/* Follow-up questions */}
      {message.followUpQuestions && (
        <div className="flex flex-col gap-2">
          <p className="font-[var(--font-ibm-plex-sans)] text-sm text-gray-12">
            Here are some questions you can ask:
          </p>
          {message.followUpQuestions.map((q, i) => (
            <button
              key={i}
              onClick={() => onQuestionClick(q)}
              className="flex items-center gap-2 text-left font-[var(--font-ibm-plex-sans)] text-sm text-gray-12 py-1 hover:text-blue-11 transition-colors cursor-pointer"
            >
              <Send className="w-3.5 h-3.5 text-blue-11 shrink-0 rotate-[-30deg]" />
              {q}
            </button>
          ))}
        </div>
      )}

      {/* Actions */}
      <div className="flex items-center justify-between mt-1">
        <button
          onClick={handleAddToNotes}
          className={`flex items-center gap-2 border rounded-md px-3 py-1.5 text-sm font-inter transition-colors cursor-pointer ${
            addedToNotes
              ? "border-green-500 text-green-700 bg-green-50"
              : "border-gray-7 text-gray-12 hover:bg-gray-2"
          }`}
        >
          {addedToNotes ? <Check className="w-4 h-4" /> : <NotepadText className="w-4 h-4" />}
          {addedToNotes ? "Added!" : "Add to Notes"}
          {!addedToNotes && <ChevronDown className="w-3 h-3" />}
        </button>
        <div className="flex items-center gap-3">
          <button
            onClick={handleCopy}
            className={`p-1.5 rounded transition-colors cursor-pointer ${
              copied ? "bg-green-50" : "hover:bg-gray-2"
            }`}
          >
            {copied ? (
              <Check className="w-4 h-4 text-green-600" />
            ) : (
              <Copy className="w-4 h-4 text-gray-9" />
            )}
          </button>
          <button
            onClick={() => setLiked(liked === "up" ? null : "up")}
            className={`p-1.5 rounded transition-colors cursor-pointer ${
              liked === "up" ? "bg-blue-2" : "hover:bg-gray-2"
            }`}
          >
            <ThumbsUp className={`w-4 h-4 ${liked === "up" ? "text-blue-11" : "text-gray-9"}`} />
          </button>
          <button
            onClick={() => setLiked(liked === "down" ? null : "down")}
            className={`p-1.5 rounded transition-colors cursor-pointer ${
              liked === "down" ? "bg-red-50" : "hover:bg-gray-2"
            }`}
          >
            <ThumbsDown className={`w-4 h-4 ${liked === "down" ? "text-red-500" : "text-gray-9"}`} />
          </button>
        </div>
      </div>
    </div>
  );
}
