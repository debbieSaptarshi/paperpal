"use client";

import {
  Plus,
  Search,
  ArrowDownWideNarrow,
  Filter,
  FileText,
  StickyNote,
} from "lucide-react";

const documents = [
  {
    id: 1,
    title: "Climate change and chronic kidney disease: A global analysis integrating the global...",
    type: "file" as const,
    date: "24 Jun 2026",
    avatars: [{ initials: "TT", color: "#dbeafe" }],
  },
  {
    id: 2,
    title: "Global, regional, national burden of depressive disorders in people aged 60 and over...",
    type: "file" as const,
    date: "24 Jun 2026",
    avatars: [{ initials: "TT", color: "#dcfce7" }],
  },
  {
    id: 3,
    title: "Global trends of chronic kidney disease from 1990 to 2021: a systematic analysis...",
    type: "document" as const,
    date: "24 Jun 2026",
    avatars: [
      { initials: "TT", color: "#dbeafe" },
      { initials: "PJ", color: "#dbeafe" },
    ],
  },
  {
    id: 4,
    title: "At regional and national levels, the incidence of CKD was positively correlated with...",
    type: "note" as const,
    date: "24 Jun 2026",
    avatars: [{ initials: "TT", color: "#dcfce7" }],
  },
  {
    id: 5,
    title: "At regional and national levels, the incidence of CKD was positively correlated with...",
    type: "note" as const,
    date: "24 Jun 2026",
    avatars: [{ initials: "TT", color: "#fef3c7" }],
  },
];

export default function DocumentsSection() {
  return (
    <div className="py-8 px-[77px]">
      {/* Header */}
      <h2 className="font-[var(--font-ibm-plex-sans)] font-semibold text-[32px] leading-[1.5] text-black mb-5">
        Documents
      </h2>

      {/* Toolbar */}
      <div className="flex items-center justify-between mb-4">
        <button className="flex items-center gap-1 bg-blue-11 text-white rounded-md px-4 py-2 h-10 font-[var(--font-ibm-plex-sans)] font-medium text-sm">
          <Plus className="w-4 h-4" />
          <span>Create new</span>
        </button>

        <div className="relative">
          <input
            type="text"
            placeholder="Search in Library"
            className="w-[350px] h-10 bg-white border border-gray-7 rounded-md px-4 pr-10 font-[var(--font-ibm-plex-sans)] text-sm text-gray-12 placeholder:text-gray-11 outline-none focus:border-blue-11"
          />
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-9" />
        </div>
      </div>

      {/* Sort and filter */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center">
          <input type="checkbox" className="w-4 h-4 rounded border-gray-7 bg-blue-2 accent-blue-11" />
        </div>
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-1 border border-gray-7 rounded-md px-2.5 h-8 font-[var(--font-ibm-plex-sans)] font-medium text-sm text-gray-11">
            Sort by date created
            <ArrowDownWideNarrow className="w-4 h-4" />
          </button>
          <button className="flex items-center gap-1 border border-gray-7 rounded-md px-2.5 h-8 font-[var(--font-ibm-plex-sans)] font-medium text-sm text-gray-11">
            Filter
            <Filter className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Documents list */}
      <div className="bg-white border border-[#e4eaf7] rounded-xl overflow-hidden">
        {documents.map((doc, index) => (
          <div
            key={doc.id}
            className={`flex items-center px-5 py-3.5 ${
              index !== documents.length - 1 ? "border-b border-[#e4eaf7]" : ""
            } hover:bg-gray-2 transition-colors cursor-pointer`}
          >
            {/* Checkbox */}
            <input
              type="checkbox"
              className="w-4 h-4 rounded border-gray-7 bg-blue-2 accent-blue-11 mr-4 shrink-0"
            />

            {/* Document type icon */}
            <div className="mr-3 shrink-0">
              <DocumentIcon type={doc.type} />
            </div>

            {/* Title */}
            <p className="flex-1 font-[var(--font-ibm-plex-sans)] text-sm text-gray-12 leading-6 truncate">
              {doc.title}
            </p>

            {/* Avatars */}
            <div className="flex items-center gap-0 ml-4 shrink-0">
              {doc.avatars.map((avatar, i) => (
                <div
                  key={i}
                  className="w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-[var(--font-ibm-plex-sans)] text-gray-12 -ml-1 first:ml-0"
                  style={{ backgroundColor: avatar.color }}
                >
                  {avatar.initials}
                </div>
              ))}
            </div>

            {/* Date */}
            <span className="font-[var(--font-ibm-plex-sans)] text-sm text-gray-12 ml-6 shrink-0 whitespace-nowrap">
              {doc.date}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function DocumentIcon({ type }: { type: "file" | "document" | "note" }) {
  const bgColor = type === "file" ? "#e8f5e9" : type === "document" ? "#e3f2fd" : "#fff3e0";

  return (
    <div
      className="w-6 h-6 rounded-full flex items-center justify-center"
      style={{ backgroundColor: bgColor }}
    >
      {type === "file" && <FileText className="w-3 h-3 text-green-700" />}
      {type === "document" && <FileText className="w-3 h-3 text-blue-700" />}
      {type === "note" && <StickyNote className="w-3 h-3 text-orange-700" />}
    </div>
  );
}
