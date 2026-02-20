import { Link, useLocation } from "wouter";
import { BookOpen, Mic, Languages, PenTool, LayoutGrid, MessageSquare } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { label: "Dashboard", href: "/", icon: LayoutGrid },
  { label: "Grammar", href: "/category/grammar", icon: BookOpen },
  { label: "Sentence", href: "/category/sentence", icon: PenTool },
  { label: "Tenses", href: "/category/tenses", icon: Languages },
  { label: "Pronunciation", href: "/category/pronunciation", icon: Mic },
  { label: "BBC Accent", href: "/category/bbc_accent", icon: Mic }, // Reusing Mic for accent
  { label: "Idioms", href: "/category/idioms", icon: MessageSquare },
];

export function Navigation() {
  const [location] = useLocation();

  return (
    <nav className="hidden lg:flex flex-col w-64 bg-card h-screen border-r border-border/40 fixed left-0 top-0 overflow-y-auto p-6 z-40">
      <div className="flex items-center gap-3 mb-10 px-2">
        <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-primary-foreground font-bold text-xl shadow-lg shadow-primary/20">
          FH
        </div>
        <span className="font-display font-bold text-xl tracking-tight text-foreground">
          FriendsHub
        </span>
      </div>

      <div className="space-y-1.5">
        <p className="px-3 text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2">Menu</p>
        {NAV_ITEMS.map((item) => {
          const isActive = location === item.href;
          return (
            <Link key={item.href} href={item.href} className={cn(
              "flex items-center gap-3 px-3 py-2.5 rounded-xl font-medium transition-all duration-200 group",
              isActive 
                ? "bg-primary text-primary-foreground shadow-md shadow-primary/25" 
                : "text-muted-foreground hover:bg-muted hover:text-foreground"
            )}>
              <item.icon className={cn(
                "w-5 h-5 transition-colors",
                isActive ? "text-primary-foreground" : "text-muted-foreground group-hover:text-primary"
              )} />
              {item.label}
            </Link>
          );
        })}
      </div>

      <div className="mt-auto pt-6 border-t border-border/40">
        <div className="bg-gradient-to-br from-secondary to-orange-100 rounded-2xl p-4 text-secondary-foreground">
          <h4 className="font-bold text-sm mb-1">Study Streak 🔥</h4>
          <p className="text-xs opacity-80 mb-3">Keep learning every day to build your streak!</p>
          <div className="h-1.5 bg-secondary-foreground/10 rounded-full overflow-hidden">
            <div className="h-full w-3/4 bg-secondary-foreground/60 rounded-full" />
          </div>
        </div>
      </div>
    </nav>
  );
}

export function MobileNav() {
  const [location] = useLocation();
  
  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-background/80 backdrop-blur-lg border-t border-border z-50 px-6 py-2 pb-safe">
      <div className="flex justify-between items-center max-w-md mx-auto">
        <Link href="/" className={cn(
          "flex flex-col items-center gap-1 p-2 rounded-lg transition-colors",
          location === "/" ? "text-primary" : "text-muted-foreground"
        )}>
          <LayoutGrid className="w-6 h-6" />
          <span className="text-[10px] font-medium">Home</span>
        </Link>
        
        <Link href="/category/grammar" className={cn(
          "flex flex-col items-center gap-1 p-2 rounded-lg transition-colors",
          location.includes("grammar") ? "text-primary" : "text-muted-foreground"
        )}>
          <BookOpen className="w-6 h-6" />
          <span className="text-[10px] font-medium">Study</span>
        </Link>

        <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center -mt-6 shadow-lg shadow-primary/30 border-4 border-background">
          <span className="text-white font-bold text-xl">+</span>
        </div>

        <Link href="/category/idioms" className={cn(
          "flex flex-col items-center gap-1 p-2 rounded-lg transition-colors",
          location.includes("idioms") ? "text-primary" : "text-muted-foreground"
        )}>
          <MessageSquare className="w-6 h-6" />
          <span className="text-[10px] font-medium">Idioms</span>
        </Link>
        
        <Link href="/assistant" className={cn(
          "flex flex-col items-center gap-1 p-2 rounded-lg transition-colors",
          location === "/assistant" ? "text-primary" : "text-muted-foreground"
        )}>
          <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center">
            <span className="text-[8px] font-bold text-white">AI</span>
          </div>
          <span className="text-[10px] font-medium">Assistant</span>
        </Link>
      </div>
    </div>
  );
}
