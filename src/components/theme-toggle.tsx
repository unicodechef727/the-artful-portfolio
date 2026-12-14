import { useEffect, useState } from "react";
import { Cloud, Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

type Theme = "light" | "dark" | "sky";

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
    const initial = saved === "light" || saved === "sky" ? saved : "dark";
    setTheme(initial);
    applyTheme(initial);
  }, []);

  function toggleTheme() {
    const next = theme === "dark" ? "light" : theme === "light" ? "sky" : "dark";
    setTheme(next);
    applyTheme(next);
    try {
      localStorage.setItem("portfolio-theme", next);
    } catch {
      // A blocked preference store should not prevent changing the theme.
    }
  }

  const label = theme === "dark" ? "Switch to light mode" : theme === "light" ? "Switch to sky mode" : "Switch to dark mode";

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="ghost" size="icon" onClick={toggleTheme} aria-label={label}>
            {theme === "dark" ? <Sun aria-hidden="true" /> : theme === "light" ? <Cloud aria-hidden="true" /> : <Moon aria-hidden="true" />}
          </Button>
        </TooltipTrigger>
        <TooltipContent>{label} · Light / Sky / Dark</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}