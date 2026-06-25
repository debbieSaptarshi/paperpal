"use client";

import { useRouter } from "next/navigation";
import Sidebar from "@/components/Sidebar";
import AskPaperpal from "@/components/AskPaperpal";
import DocumentsSection from "@/components/DocumentsSection";

export default function Home() {
  const router = useRouter();

  const handleSubmit = (files: { id: string; name: string }[], query: string) => {
    sessionStorage.setItem(
      "paperpal_session",
      JSON.stringify({ files, query, timestamp: Date.now() })
    );
    router.push("/review");
  };

  return (
    <div className="flex h-screen bg-[#fefefe]">
      <Sidebar />
      <main className="flex-1 overflow-y-auto">
        <div className="flex flex-col items-center px-10 pt-16">
          <AskPaperpal onSubmit={handleSubmit} />
        </div>
        <div className="px-10 mt-8 relative">
          <div className="absolute inset-0 bg-[rgba(228,234,247,0.4)] -z-10" />
          <DocumentsSection />
        </div>
      </main>
    </div>
  );
}
