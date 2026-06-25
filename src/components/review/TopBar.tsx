"use client";

import { Menu } from "lucide-react";

interface TopBarProps {
  title: string;
  loading?: boolean;
}

export default function TopBar({ title, loading = false }: TopBarProps) {
  return (
    <header className="flex items-center justify-between h-[52px] px-4 border-b border-gray-7 bg-white shrink-0">
      <div className="flex items-center gap-3">
        <button className="p-1 hover:bg-gray-2 rounded">
          <Menu className="w-5 h-5 text-gray-12" />
        </button>
        <PaperpalLogoSmall />
        <span
          className={`font-[var(--font-ibm-plex-sans)] font-medium text-sm ${
            loading ? "text-gray-9" : "text-gray-12"
          }`}
        >
          {loading ? "Loading Title..." : title}
        </span>
      </div>
      <button className="flex items-center gap-2 bg-[#F59E0B] hover:bg-[#D97706] text-white rounded-md px-4 py-1.5 text-sm font-medium transition-colors">
        <span className="text-xs">👑</span>
        Upgrade to Prime
      </button>
    </header>
  );
}

function PaperpalLogoSmall() {
  return (
    <svg width="22" height="22" viewBox="0 0 32 32" fill="none">
      <rect width="32" height="32" rx="8" fill="#1B4DC0" />
      <path
        d="M8 16C8 11.5817 11.5817 8 16 8V8C20.4183 8 24 11.5817 24 16V24H16C11.5817 24 8 20.4183 8 16V16Z"
        fill="white"
      />
    </svg>
  );
}
