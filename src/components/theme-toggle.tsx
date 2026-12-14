import { useEffect, useState } from "react";
import { Cloud, Moon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

type Theme = "dark" | "sky";

function applyTheme(theme: Theme) {
  document.documentElement.classList.toggle("dark", theme === "dark");
  document.documentElement.classList.toggle("sky", theme === "sky");
}

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("dark");

  useEffect(() => {
    let saved: string | null = null;
    try {
      saved = localStorage.getItem("portfolio-theme");
    } catch {
      // Theme switching still works when browser storage is unavailable.
    }
    // A saved "light" preference from the removed white theme falls back to dark.
    const initial = saved === "sky" ? "sky" : "dark";
    setTheme(initial);
    applyTheme(initial);
  }, []);

  function toggleTheme() {
    const next: Theme = theme === "dark" ? "sky" : "dark";
    setTheme(next);
    applyTheme(next);
    try {
      localStorage.setItem("portfolio-theme", next);
    } catch {
      // A blocked preference store should not prevent changing the theme.
    }
  }

  const label = theme === "dark" ? "Switch to sky mode" : "Switch to dark mode";

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="ghost" size="icon" onClick={toggleTheme} aria-label={label}>
            {theme === "dark" ? <Cloud aria-hidden="true" /> : <Moon aria-hidden="true" />}
          </Button>
        </TooltipTrigger>
        <TooltipContent>{label} · Dark / Sky</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
