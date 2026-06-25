"use client";

import { useRef } from "react";
import { Plus } from "lucide-react";

interface Source {
  id: string;
  title: string;
  checked: boolean;
}

interface SourcesPanelProps {
  sources: Source[];
  loading?: boolean;
  onToggleSource?: (id: string) => void;
  onToggleAll?: () => void;
  onAddSource?: (name: string) => void;
}

export default function SourcesPanel({
  sources,
  loading = false,
  onToggleSource,
  onToggleAll,
  onAddSource,
}: SourcesPanelProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const allChecked = sources.length > 0 && sources.every((s) => s.checked);

  const handleAddSource = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && onAddSource) {
      Array.from(files).forEach((f) => {
        const name = f.name.length > 35
          ? f.name.slice(0, 30) + "..."
          : f.name;
        onAddSource(name);
      });
    }
    e.target.value = "";
  };

  return (
    <div className="w-[240px] h-full border-r border-gray-7 bg-white flex flex-col shrink-0">
      <input
        ref={fileInputRef}
        type="file"
        multiple
        accept=".pdf,.doc,.docx,.txt"
        onChange={handleFileChange}
        className="hidden"
      />

      {/* Header */}
      <div className="flex items-center justify-between px-4 py-4 shrink-0">
        <h2 className="font-[var(--font-ibm-plex-sans)] font-semibold text-base text-gray-12">
          {loading ? "Ask Paperpal" : "Sources"}
        </h2>
        <button className="p-1 hover:bg-gray-2 rounded" title="Collapse panel">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <rect x="1" y="1" width="14" height="14" rx="2" stroke="#5D6A81" strokeWidth="1.2" />
            <line x1="6" y1="1" x2="6" y2="15" stroke="#5D6A81" strokeWidth="1.2" />
          </svg>
        </button>
      </div>

      {/* Add Source button */}
      <div className="px-4 mb-4 shrink-0">
        <button
          onClick={handleAddSource}
          className="flex items-center justify-center gap-2 w-full border border-gray-7 rounded-md py-2 text-blue-11 font-inter font-medium text-sm hover:bg-blue-2 transition-colors cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Add Source
        </button>
      </div>

      {/* Select all */}
      <div className="flex items-center justify-between px-4 mb-3 shrink-0">
        <span className="font-inter text-xs text-gray-11">
          {loading ? "All Sources" : "Select all Sources"}
        </span>
        <input
          type="checkbox"
          checked={allChecked}
          onChange={onToggleAll}
          className="w-4 h-4 rounded accent-blue-11 cursor-pointer"
        />
      </div>

      {/* Sources list */}
      <div className="flex flex-col gap-1 px-2 flex-1 overflow-y-auto">
        {sources.map((source) => (
          <SourceItem
            key={source.id}
            source={source}
            loading={loading}
            onToggle={() => onToggleSource?.(source.id)}
          />
        ))}
      </div>
    </div>
  );
}

function SourceItem({
  source,
  loading,
  onToggle,
}: {
  source: Source;
  loading?: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="flex items-center gap-2 px-2 py-2.5 rounded-lg hover:bg-gray-2 cursor-pointer group">
      <div className="shrink-0">
        {loading ? <LoadingIcon /> : <PdfFileIcon />}
      </div>
      <span className="flex-1 font-inter text-sm text-gray-12 truncate">
        {source.title}
      </span>
      <input
        type="checkbox"
        checked={source.checked}
        onChange={onToggle}
        className="w-4 h-4 rounded accent-blue-11 shrink-0 cursor-pointer"
      />
    </div>
  );
}

function PdfFileIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <path d="M4 2h8l4 4v12a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V2Z" fill="#FEE2E2" stroke="#E53935" strokeWidth="0.8" />
      <path d="M12 2v4h4" stroke="#E53935" strokeWidth="0.8" fill="none" />
      <text x="5.5" y="14" fill="#E53935" fontSize="5.5" fontWeight="bold" fontFamily="sans-serif">PDF</text>
    </svg>
  );
}

function LoadingIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <circle cx="10" cy="10" r="7" stroke="#CAD5E7" strokeWidth="1.5" fill="none" />
      <path d="M10 3a7 7 0 0 1 7 7" stroke="#1B4DC0" strokeWidth="1.5" strokeLinecap="round" fill="none">
        <animateTransform attributeName="transform" type="rotate" from="0 10 10" to="360 10 10" dur="1s" repeatCount="indefinite" />
      </path>
    </svg>
  );
}
