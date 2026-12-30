"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

const STORAGE_KEY = "warptex-theme";

export function ThemeToggle() {
    const [dark, setDark] = useState(false);

    // Runs only in the browser after the component mounts
    useEffect(() => {
        const saved = localStorage.getItem(STORAGE_KEY);
        const isDark =
            saved === "dark" ||
            (!saved && window.matchMedia("(prefers-color-scheme: dark)").matches);

        setDark(isDark);
        document.documentElement.classList.toggle("dark", isDark);
    }, []);

    function toggleTheme() {
        const nextDark = !dark;
        setDark(nextDark);
        document.documentElement.classList.toggle("dark", nextDark);
        localStorage.setItem(STORAGE_KEY, nextDark ? "dark" : "light");
    }

    return (
        <button
            type="button"
            onClick={toggleTheme}
            className="rounded-lg p-2 text-muted transition-colors hover:bg-surface-hover hover:text-foreground"
            aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
            title={dark ? "Switch to light mode" : "Switch to dark mode"}
        >
            {dark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
        </button>
    );
}