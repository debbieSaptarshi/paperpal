"use client";

import { useState, useEffect, useCallback } from "react";
import TopBar from "@/components/review/TopBar";
import SourcesPanel from "@/components/review/SourcesPanel";
import ChatPanel from "@/components/review/ChatPanel";
import NotesPanel from "@/components/review/NotesPanel";

interface Source {
  id: string;
  title: string;
  checked: boolean;
}

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  sources?: number;
  followUpQuestions?: string[];
  typing?: boolean;
}

async function callClaudeAPI(
  messages: { role: string; content: string }[],
  sources: string[]
): Promise<string> {
  const response = await fetch("/api/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ messages, sources }),
  });

  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.details || "API request failed");
  }

  const data = await response.json();
  return data.content;
}

export default function ReviewPage() {
  const [loading, setLoading] = useState(true);
  const [title, setTitle] = useState("Loading Title...");
  const [sources, setSources] = useState<Source[]>([]);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [notes, setNotes] = useState<string[]>([]);
  const [activeNote, setActiveNote] = useState<string | undefined>();

  useEffect(() => {
    const sessionData = sessionStorage.getItem("paperpal_session");
    let fileSources: Source[] = [];

    if (sessionData) {
      const { files } = JSON.parse(sessionData);
      fileSources = files.map((f: { id: string; name: string }, i: number) => ({
        id: f.id || String(i),
        title: f.name,
        checked: true,
      }));
    }

    if (fileSources.length === 0) {
      fileSources = [
        { id: "1", title: "Effects of a liquefied petroleum gas s...", checked: true },
        { id: "2", title: "Air pollution and green mergers and a...", checked: true },
        { id: "3", title: "Association between ambient air poll...", checked: true },
      ];
    }

    setSources(fileSources);

    const timer = setTimeout(() => {
      setLoading(false);
      setTitle("Understanding Air Pollution");
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  const handleToggleSource = useCallback((id: string) => {
    setSources((prev) =>
      prev.map((s) => (s.id === id ? { ...s, checked: !s.checked } : s))
    );
  }, []);

  const handleToggleAll = useCallback(() => {
    setSources((prev) => {
      const allChecked = prev.every((s) => s.checked);
      return prev.map((s) => ({ ...s, checked: !allChecked }));
    });
  }, []);

  const handleSendMessage = useCallback(
    async (content: string) => {
      const userMsg: ChatMessage = {
        id: Date.now().toString(),
        role: "user",
        content,
      };

      const typingMsg: ChatMessage = {
        id: "typing",
        role: "assistant",
        content: "",
        typing: true,
      };

      setMessages((prev) => [...prev, userMsg, typingMsg]);

      try {
        const chatHistory = [...messages, userMsg]
          .filter((m) => !m.typing)
          .map((m) => ({ role: m.role, content: m.content }));

        const sourceNames = sources
          .filter((s) => s.checked)
          .map((s) => s.title);

        const aiContent = await callClaudeAPI(chatHistory, sourceNames);
        const checkedCount = sources.filter((s) => s.checked).length;

        const aiMsg: ChatMessage = {
          id: (Date.now() + 1).toString(),
          role: "assistant",
          content: aiContent,
          sources: checkedCount,
          followUpQuestions: [
            "Can you elaborate on the methodology used?",
            "What are the key limitations of these studies?",
            "How do these findings compare to previous research?",
          ],
        };

        setMessages((prev) => prev.filter((m) => m.id !== "typing").concat(aiMsg));

        if (!activeNote) {
          setActiveNote("My Notes 1");
        }
      } catch (error) {
        const errorMsg: ChatMessage = {
          id: (Date.now() + 1).toString(),
          role: "assistant",
          content: "Sorry, I encountered an error connecting to the AI service. Please check your API key and try again.",
        };
        setMessages((prev) => prev.filter((m) => m.id !== "typing").concat(errorMsg));
      }
    },
    [sources, activeNote, messages]
  );

  const handleAddSource = useCallback((name: string) => {
    setSources((prev) => [
      ...prev,
      { id: crypto.randomUUID(), title: name, checked: true },
    ]);
  }, []);

  const handleAddNote = useCallback((content: string) => {
    setNotes((prev) => [...prev, content]);
    if (!activeNote) {
      setActiveNote("My Notes 1");
    }
  }, [activeNote]);

  const handleStartNote = useCallback(() => {
    setActiveNote("My Notes 1");
  }, []);

  const checkedSources = sources.filter((s) => s.checked).length;

  return (
    <div className="flex flex-col h-screen bg-white">
      <TopBar title={title} loading={loading} />
      <div className="flex flex-1 min-h-0">
        <SourcesPanel
          sources={sources}
          loading={loading}
          onToggleSource={handleToggleSource}
          onToggleAll={handleToggleAll}
          onAddSource={handleAddSource}
        />
        <ChatPanel
          messages={messages}
          questionsLeft={5}
          totalQuestions={5}
          sourcesCount={checkedSources}
          wordsUsed={messages.filter((m) => m.role === "assistant" && !m.typing).length > 0 ? 678 : undefined}
          wordsLimit={1200}
          onSendMessage={handleSendMessage}
          onAddNote={handleAddNote}
        />
        <NotesPanel
          activeNote={activeNote}
          hasNotes={notes.length > 0 || !!activeNote}
          notes={notes}
          onStartNote={handleStartNote}
        />
      </div>
    </div>
  );
}
