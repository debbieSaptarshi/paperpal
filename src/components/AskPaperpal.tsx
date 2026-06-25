"use client";

import { useState, useRef } from "react";
import {
  Upload,
  Link,
  ClipboardPaste,
  Filter,
  ArrowRight,
  FileText,
  Search,
  PenLine,
  MessageSquare,
  ShieldCheck,
  X,
} from "lucide-react";

interface UploadedFile {
  id: string;
  name: string;
}

interface AskPaperpalProps {
  onSubmit?: (files: UploadedFile[], query: string) => void;
}

export default function AskPaperpal({ onSubmit }: AskPaperpalProps) {
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([]);
  const [query, setQuery] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const removeFile = (id: string) => {
    setUploadedFiles((files) => files.filter((f) => f.id !== id));
  };

  const handleFileUpload = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      const newFiles: UploadedFile[] = Array.from(files).map((f) => ({
        id: crypto.randomUUID(),
        name: f.name.length > 45 ? f.name.slice(0, 20) + "..." + f.name.slice(-20) : f.name,
      }));
      setUploadedFiles((prev) => [...prev, ...newFiles]);
    }
    e.target.value = "";
  };

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      setQuery((prev) => prev + text);
      textareaRef.current?.focus();
    } catch {
      textareaRef.current?.focus();
    }
  };

  const handleSubmit = () => {
    if (uploadedFiles.length > 0 || query.trim()) {
      onSubmit?.(uploadedFiles, query);
    }
  };

  const handleQuickAction = (action: string) => {
    setQuery(action + ": ");
    textareaRef.current?.focus();
  };

  const canSubmit = uploadedFiles.length > 0 || query.trim().length > 0;

  return (
    <div className="flex flex-col items-center w-full max-w-[1020px]">
      <input
        ref={fileInputRef}
        type="file"
        multiple
        accept=".pdf,.doc,.docx,.txt"
        onChange={handleFileChange}
        className="hidden"
      />

      {/* Title */}
      <h1 className="font-[var(--font-ibm-plex-sans)] font-semibold text-[40px] leading-[1.5] text-black text-center mb-5">
        Ask Paperpal
      </h1>

      {/* Input Area */}
      <div className="w-full">
        <div className="relative w-full min-h-[248px] bg-white border border-blue-border rounded-xl shadow-[0px_0px_10px_rgba(94,153,255,0.25)] flex flex-col">
          {/* Uploaded file chips */}
          {uploadedFiles.length > 0 && (
            <div className="flex flex-wrap gap-2.5 px-5 pt-4">
              {uploadedFiles.map((file) => (
                <FileChip key={file.id} name={file.name} onRemove={() => removeFile(file.id)} />
              ))}
            </div>
          )}

          {/* Text area */}
          <textarea
            ref={textareaRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Write, Paste, Upload or start with an action below."
            className="flex-1 px-5 pt-4 pb-16 resize-none outline-none font-[var(--font-ibm-plex-sans)] text-base text-gray-12 placeholder:text-gray-9 leading-[1.5] min-h-[140px] rounded-xl"
            onKeyDown={(e) => {
              if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
                handleSubmit();
              }
            }}
          />

          {/* Bottom bar */}
          <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between">
            {/* Left buttons */}
            <div className="flex items-center gap-2.5">
              <ActionPill icon={<Upload className="w-4 h-4" />} label="Upload files" onClick={handleFileUpload} />
              <ActionPill icon={<Link className="w-4 h-4" />} label="Link" onClick={() => {}} />
              <ActionPill icon={<ClipboardPaste className="w-4 h-4" />} label="Paste text" onClick={handlePaste} />
            </div>

            {/* Right buttons */}
            <div className="flex items-center gap-2.5">
              <ActionPill icon={<Filter className="w-4 h-4" />} label="Filter" onClick={() => {}} />
              <button
                onClick={handleSubmit}
                disabled={!canSubmit}
                className={`flex items-center justify-center rounded-[10px] px-3.5 py-3 cursor-pointer transition-colors ${
                  canSubmit
                    ? "bg-blue-11 hover:bg-[#163f9e]"
                    : "bg-blue-11/50 cursor-not-allowed"
                }`}
              >
                <ArrowRight className="w-4 h-4 text-white" />
              </button>
            </div>
          </div>
        </div>

        {/* Quick action chips */}
        <div className="flex items-center justify-center gap-[19px] mt-10">
          <QuickAction icon={<PenLine className="w-4 h-4" />} label="Grammar check" onClick={() => handleQuickAction("Grammar check")} />
          <QuickAction icon={<Search className="w-4 h-4" />} label="Find papers" onClick={() => handleQuickAction("Find papers")} />
          <QuickAction icon={<FileText className="w-4 h-4" />} label="Rewrite" onClick={() => handleQuickAction("Rewrite")} />
          <QuickAction icon={<MessageSquare className="w-4 h-4" />} label="Chat with papers" onClick={() => handleQuickAction("Chat with papers")} />
          <QuickAction icon={<ShieldCheck className="w-4 h-4" />} label="Plagiarism check" onClick={() => handleQuickAction("Plagiarism check")} />
        </div>
      </div>
    </div>
  );
}

function FileChip({ name, onRemove }: { name: string; onRemove: () => void }) {
  return (
    <div className="flex items-center gap-2.5 bg-[#f4f6fb] rounded-[10px] px-2.5 py-1.5">
      <div className="flex items-center gap-[5px]">
        <PdfIcon />
        <span className="font-[var(--font-ibm-plex-sans)] text-sm text-gray-12 leading-6 whitespace-nowrap">
          {name}
        </span>
      </div>
      <button onClick={onRemove} className="cursor-pointer hover:opacity-70 transition-opacity">
        <X className="w-[9px] h-[9px] text-gray-12" />
      </button>
    </div>
  );
}

function PdfIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d="M3 1.5h6.5L13 5v9.5a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-13Z" stroke="#E53935" strokeWidth="1" fill="none" />
      <path d="M9.5 1.5V5H13" stroke="#E53935" strokeWidth="1" fill="none" />
      <text x="4" y="12.5" fill="#E53935" fontSize="5" fontWeight="bold" fontFamily="sans-serif">PDF</text>
    </svg>
  );
}

function ActionPill({
  icon,
  label,
  onClick,
}: {
  icon: React.ReactNode;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="flex items-center gap-1 border border-[#d9d9d9] rounded-[20px] px-5 py-3 hover:bg-gray-50 transition-colors cursor-pointer"
    >
      <span className="text-[#222]">{icon}</span>
      <span className="font-inter font-medium text-sm text-[#222]">{label}</span>
    </button>
  );
}

function QuickAction({
  icon,
  label,
  onClick,
}: {
  icon: React.ReactNode;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="flex items-center gap-1 bg-[#f4f6fb] rounded-[10px] px-5 py-3 hover:bg-[#eaeffa] transition-colors cursor-pointer"
    >
      <span className="text-[#222]">{icon}</span>
      <span className="font-inter font-medium text-sm text-[#222]">{label}</span>
    </button>
  );
}
