"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  FileText,
  PenTool,
  Database,
  ShieldCheck,
  Plug,
  Wrench,
  Bot,
  Users,
  Brain,
  BarChart3,
  TestTube,
  Rocket,
  Smartphone,
  Code2,
  Zap,
  Trophy,
} from "lucide-react";

const navItems = [
  { href: "/", label: "Dashboard", icon: Home },
  { href: "/exercise/exercise-1", label: "1. PRD Schrijven", icon: FileText },
  { href: "/exercise/exercise-2", label: "2. Figma-to-Code", icon: PenTool },
  { href: "/exercise/exercise-3", label: "3. DB Schema", icon: Database },
  { href: "/exercise/exercise-4", label: "4. Beveiligde API", icon: ShieldCheck },
  { href: "/exercise/exercise-5", label: "5. MCP Server", icon: Plug },
  { href: "/exercise/exercise-6", label: "6. Custom Skill", icon: Wrench },
  { href: "/exercise/exercise-7", label: "7. Eerste Agent", icon: Bot },
  { href: "/exercise/exercise-8", label: "8. Agent Team", icon: Users },
  { href: "/exercise/exercise-9", label: "9. RAG Pipeline", icon: Brain },
  { href: "/exercise/exercise-10", label: "10. RAG Evaluatie", icon: BarChart3 },
  { href: "/exercise/exercise-11", label: "11. Test Suite", icon: TestTube },
  { href: "/exercise/exercise-12", label: "12. Capstone", icon: Rocket },
  { href: "/exercise/exercise-13", label: "13. PWA", icon: Smartphone },
  { href: "/exercise/exercise-14", label: "14. VS Code Ext", icon: Code2 },
  { href: "/exercise/exercise-15", label: "15. Agentic RAG", icon: Zap },
  { href: "/voortgang", label: "Voortgang", icon: Trophy },
];

export function Sidebar({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();

  return (
    <nav className="flex flex-col gap-0.5 p-4">
      <div className="mb-4 px-3">
        <h2 className="text-lg font-bold text-primary-dark">Oefenapp</h2>
        <p className="text-xs text-muted-foreground">Gevorderden v3</p>
      </div>
      {navItems.map(({ href, label, icon: Icon }) => {
        const isActive =
          pathname === href ||
          (href !== "/" && pathname.startsWith(href));
        return (
          <Link
            key={href}
            href={href}
            onClick={onNavigate}
            className={`flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
              isActive
                ? "bg-primary text-white"
                : "text-foreground hover:bg-surface-hover"
            }`}
          >
            <Icon size={16} />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
