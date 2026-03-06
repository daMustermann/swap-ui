import Link from "next/link";
import {
  Settings,
  Server,
  Users,
  Link as LinkIcon,
  Play,
  FileCode2,
} from "lucide-react";

const navigation = [
  { name: "Global Settings", href: "/", icon: Settings },
  { name: "Models", href: "/models", icon: Server },
  { name: "Groups", href: "/groups", icon: Users },
  { name: "Peers", href: "/peers", icon: LinkIcon },
  { name: "Hooks", href: "/hooks", icon: Play },
];

export function Sidebar() {
  return (
    <div className="flex h-full w-64 flex-col border-r border-border bg-card">
      <div className="flex h-16 items-center px-6">
        <FileCode2 className="mr-2 h-6 w-6 text-primary" />
        <span className="text-lg font-bold tracking-tight">llama-swap UI</span>
      </div>
      <div className="flex-1 overflow-y-auto py-4">
        <nav className="space-y-1 px-4">
          {navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="group flex items-center rounded-md px-3 py-2 text-sm font-medium hover:bg-accent hover:text-accent-foreground text-muted-foreground"
            >
              <item.icon
                className="mr-3 h-5 w-5 flex-shrink-0"
                aria-hidden="true"
              />
              {item.name}
            </Link>
          ))}
        </nav>
      </div>
    </div>
  );
}
