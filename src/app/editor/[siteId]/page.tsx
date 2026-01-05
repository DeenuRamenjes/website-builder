"use client";

import dynamic from "next/dynamic";
import { useParams } from "next/navigation";

// Dynamically import the editor to avoid SSR issues with Craft.js
const WebsiteEditor = dynamic(
  () => import("@/components/editor/Editor").then((mod) => mod.WebsiteEditor),
  {
    ssr: false,
    loading: () => (
      <div className="h-screen w-screen flex items-center justify-center bg-zinc-950">
        <div className="flex flex-col items-center gap-4">
          <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-500 animate-pulse flex items-center justify-center">
            <svg
              className="w-8 h-8 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"
              />
            </svg>
          </div>
          <div className="text-center">
            <h2 className="text-xl font-semibold text-white">PageCraft</h2>
            <p className="text-sm text-zinc-500 mt-1">Loading editor...</p>
          </div>
        </div>
      </div>
    ),
  }
);

export default function EditorPage() {
  const params = useParams();
  const siteId = params.siteId as string;

  return <WebsiteEditor siteId={siteId} />;
}
