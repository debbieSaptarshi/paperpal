"use client";

import { useState } from "react";
import { Plus, ExternalLink, ChevronDown, Pencil } from "lucide-react";

interface NotesPanelProps {
  activeNote?: string;
  hasNotes?: boolean;
  notes?: string[];
  onStartNote?: () => void;
}

export default function NotesPanel({
  activeNote,
  hasNotes = false,
  notes = [],
  onStartNote,
}: NotesPanelProps) {
  const [editingNote, setEditingNote] = useState("");
  const [isEditing, setIsEditing] = useState(false);

  return (
    <div className="w-[240px] h-full border-l border-gray-7 bg-white flex flex-col shrink-0">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-4 shrink-0">
        <h2 className="font-[var(--font-ibm-plex-sans)] font-semibold text-base text-gray-12">
          {activeNote || "Notes"}
        </h2>
        <div className="flex items-center gap-1">
          {hasNotes && (
            <button className="p-1 hover:bg-gray-2 rounded" title="Open in editor">
              <ExternalLink className="w-4 h-4 text-gray-9" />
            </button>
          )}
          <button className="p-1 hover:bg-gray-2 rounded" title="Collapse panel">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <rect x="1" y="1" width="14" height="14" rx="2" stroke="#5D6A81" strokeWidth="1.2" />
              <line x1="10" y1="1" x2="10" y2="15" stroke="#5D6A81" strokeWidth="1.2" />
            </svg>
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {hasNotes ? (
          <div className="flex-1 overflow-y-auto px-4 pb-4">
            {notes.map((note, i) => (
              <div key={i} className="mb-3 p-3 bg-[#FFFBEB] border border-[#FDE68A] rounded-lg">
                <p className="font-[var(--font-ibm-plex-sans)] text-xs text-gray-12 leading-5 line-clamp-4">
                  {note}
                </p>
              </div>
            ))}

            {/* Editable area */}
            {isEditing ? (
              <textarea
                value={editingNote}
                onChange={(e) => setEditingNote(e.target.value)}
                placeholder="Type your note..."
                className="w-full p-3 border border-gray-7 rounded-lg resize-none outline-none font-[var(--font-ibm-plex-sans)] text-xs text-gray-12 min-h-[100px] focus:border-blue-11"
                autoFocus
              />
            ) : (
              <button
                onClick={() => setIsEditing(true)}
                className="flex items-center gap-2 w-full p-2 border border-dashed border-gray-7 rounded-lg text-gray-9 text-xs font-inter hover:border-blue-11 hover:text-blue-11 transition-colors cursor-pointer"
              >
                <Pencil className="w-3 h-3" />
                Add a note...
              </button>
            )}
          </div>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center px-4">
            <NotepadIllustration />
            <button
              onClick={onStartNote}
              className="flex items-center gap-2 border border-gray-7 rounded-md px-4 py-2 mt-4 font-inter font-medium text-sm text-gray-12 hover:bg-gray-2 transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              Start a Note
            </button>
            <button className="flex items-center gap-1 mt-3 font-inter text-sm text-gray-11 hover:text-gray-12 transition-colors cursor-pointer">
              Select a Document
              <ChevronDown className="w-3 h-3" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function NotepadIllustration() {
  return (
    <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
      <rect x="15" y="10" width="50" height="60" rx="4" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="1.5" />
      <rect x="20" y="6" width="4" height="10" rx="2" fill="#1B4DC0" />
      <rect x="30" y="6" width="4" height="10" rx="2" fill="#1B4DC0" />
      <rect x="40" y="6" width="4" height="10" rx="2" fill="#1B4DC0" />
      <rect x="50" y="6" width="4" height="10" rx="2" fill="#1B4DC0" />
      <line x1="22" y1="28" x2="58" y2="28" stroke="#F59E0B" strokeWidth="1" strokeOpacity="0.5" />
      <line x1="22" y1="36" x2="58" y2="36" stroke="#F59E0B" strokeWidth="1" strokeOpacity="0.5" />
      <line x1="22" y1="44" x2="50" y2="44" stroke="#F59E0B" strokeWidth="1" strokeOpacity="0.5" />
      <line x1="22" y1="52" x2="54" y2="52" stroke="#F59E0B" strokeWidth="1" strokeOpacity="0.5" />
    </svg>
  );
}
