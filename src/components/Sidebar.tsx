"use client";

import { useState } from "react";
import {
  Home,
  Library,
  History,
  LayoutGrid,
  HelpCircle,
  User,
  ChevronLeft,
  ChevronRight,
  Plus,
} from "lucide-react";

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={`${
        collapsed ? "w-[80px]" : "w-[256px]"
      } h-full bg-white border-r border-gray-7 shadow-[0px_0px_10px_rgba(0,0,0,0.1)] flex flex-col justify-between shrink-0 transition-all duration-300`}
    >
      <div className="flex flex-col">
        {/* Logo and collapse */}
        <div className={`flex items-center ${collapsed ? "justify-between px-3" : "justify-between px-6"} pt-8 pb-6`}>
          {collapsed ? (
            <>
              <PaperpalLogoIcon />
              <button
                onClick={() => setCollapsed(false)}
                className="p-1 hover:bg-gray-2 rounded-lg"
              >
                <ChevronRight className="w-4 h-4 text-gray-9" />
              </button>
            </>
          ) : (
            <>
              <div className="flex items-center gap-2">
                <PaperpalLogoIcon />
                <span className="font-[var(--font-ibm-plex-sans)] font-semibold text-xl text-blue-11">
                  Paperpal
                </span>
              </div>
              <button
                onClick={() => setCollapsed(true)}
                className="p-2 hover:bg-gray-2 rounded-lg"
              >
                <ChevronLeft className="w-5 h-5 text-gray-9" />
              </button>
            </>
          )}
        </div>

        {/* New Button */}
        <div className={collapsed ? "px-3 mb-4 flex justify-center" : "px-5 mb-4"}>
          {collapsed ? (
            <button className="flex items-center justify-center bg-blue-11 text-white rounded-lg w-11 h-11">
              <Plus className="w-5 h-5" />
            </button>
          ) : (
            <button className="flex items-center gap-2 bg-blue-11 text-white rounded-lg px-5 py-2.5 w-full font-inter font-bold text-sm">
              <Plus className="w-5 h-5" />
              <span>New</span>
            </button>
          )}
        </div>

        {/* Navigation */}
        <nav className={`flex flex-col ${collapsed ? "px-2 items-center" : "px-3"}`}>
          <NavItem icon={<Home className="w-4 h-4" />} label="Dashboard" active collapsed={collapsed} />
          <NavItem icon={<Library className="w-4 h-4" />} label="Library" collapsed={collapsed} />
          <NavItem icon={<History className="w-4 h-4" />} label="History" collapsed={collapsed} />
          <NavItem icon={<LayoutGrid className="w-4 h-4" />} label="Get Paperpal for" collapsed={collapsed} />

          {/* Sub-items only when expanded */}
          {!collapsed && (
            <div className="flex flex-col ml-6 pb-2">
              <SubNavItem icon={<MsWordIcon />} label="MS Word" />
              <SubNavItem icon={<GoogleDocsIcon />} label="Google Docs" />
              <SubNavItem icon={<OverleafIcon />} label="Overleaf" />
            </div>
          )}

          <NavItem icon={<ExpertIcon />} label="Human Expert Services" collapsed={collapsed} />
          <NavItem icon={<PricingIcon />} label="Pricing" collapsed={collapsed} />
        </nav>
      </div>

      {/* Bottom section */}
      <div className={`flex flex-col ${collapsed ? "px-2 items-center" : "px-3"} pb-6 border-t border-[#d9d9d9]/60 mx-3 pt-2`}>
        <NavItem icon={<HelpCircle className="w-4 h-4" />} label="Help Center" collapsed={collapsed} />
        <NavItem icon={<User className="w-4 h-4" />} label="Tessy Thomas" collapsed={collapsed} />
      </div>
    </aside>
  );
}

function NavItem({
  icon,
  label,
  active = false,
  collapsed = false,
}: {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  collapsed?: boolean;
}) {
  if (collapsed) {
    return (
      <div
        className={`flex items-center justify-center w-[52px] h-[52px] rounded-xl cursor-pointer ${
          active ? "border-b border-[rgba(245,239,235,0.16)]" : "hover:bg-gray-2"
        }`}
        title={label}
      >
        <span className={active ? "text-gray-12" : "text-gray-9"}>{icon}</span>
      </div>
    );
  }

  return (
    <div
      className={`flex items-center gap-2.5 px-5 py-3.5 rounded-xl cursor-pointer ${
        active
          ? "border-b border-[rgba(245,239,235,0.16)]"
          : "hover:bg-gray-2"
      }`}
    >
      <span className={active ? "text-gray-12" : "text-gray-9"}>{icon}</span>
      <span
        className={`font-inter font-medium text-sm ${
          active ? "text-[#222]" : "text-gray-9"
        }`}
      >
        {label}
      </span>
    </div>
  );
}

function SubNavItem({
  icon,
  label,
}: {
  icon: React.ReactNode;
  label: string;
}) {
  return (
    <div className="flex items-center gap-2.5 px-2.5 py-1.5 rounded-xl cursor-pointer hover:bg-gray-2">
      <span className="w-6 h-6 flex items-center justify-center">{icon}</span>
      <span className="font-inter font-medium text-sm text-gray-9">{label}</span>
    </div>
  );
}

function PaperpalLogoIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
      <rect width="32" height="32" rx="8" fill="#1B4DC0" />
      <path
        d="M8 16C8 11.5817 11.5817 8 16 8V8C20.4183 8 24 11.5817 24 16V24H16C11.5817 24 8 20.4183 8 16V16Z"
        fill="white"
      />
    </svg>
  );
}

function MsWordIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <rect width="20" height="20" rx="3" fill="#185ABD" />
      <path d="M4 5H16V15H4V5Z" fill="#185ABD" />
      <text x="6" y="14" fill="white" fontSize="9" fontWeight="bold" fontFamily="sans-serif">
        W
      </text>
    </svg>
  );
}

function GoogleDocsIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <path d="M5 2H12L16 6V18H5V2Z" fill="#4285F4" />
      <path d="M12 2L16 6H12V2Z" fill="#A1C2FA" />
      <rect x="7" y="9" width="7" height="1" rx="0.5" fill="white" />
      <rect x="7" y="11.5" width="5" height="1" rx="0.5" fill="white" />
      <rect x="7" y="14" width="6" height="1" rx="0.5" fill="white" />
    </svg>
  );
}

function OverleafIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <circle cx="10" cy="10" r="9" fill="#47A141" />
      <path
        d="M10 4C7 8 6 12 9 16C12 12 13 8 10 4Z"
        fill="white"
        stroke="white"
        strokeWidth="0.5"
      />
    </svg>
  );
}

function ExpertIcon() {
  return (
    <div className="w-4 h-4 bg-[#E8590C] rounded-sm flex items-center justify-center">
      <span className="text-white text-[8px] font-bold">E</span>
    </div>
  );
}

function PricingIcon() {
  return (
    <span className="text-sm">💰</span>
  );
}
