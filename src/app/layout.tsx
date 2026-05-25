import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Sidebar } from "@/components/layout/Sidebar";
import { ProgressBar } from "@/components/exercise/ProgressBar";

export const metadata: Metadata = {
  title: "Vibe Coding Oefenapp Gevorderden (v3)",
  description:
    "15 interactieve oefeningen voor gevorderden — van PRD schrijven tot een complete AI Product Sprint.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="nl" className="h-full antialiased">
      <body className="flex h-full min-h-screen">
        {/* Desktop sidebar */}
        <aside className="hidden w-72 shrink-0 overflow-y-auto border-r border-border bg-surface lg:flex lg:flex-col">
          <Sidebar />
          <div className="mt-auto border-t border-border p-4">
            <ProgressBar />
          </div>
        </aside>

        {/* Mobile header + main content */}
        <div className="flex min-h-screen flex-1 flex-col">
          <Header />
          <main className="flex-1 overflow-y-auto p-4 md:p-8">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
