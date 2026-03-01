'use client';
import React, { createContext, useContext, useState, useEffect } from 'react';

type Theme = 'light' | 'dark';

interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>('dark');
  const [mounted, setMounted] = useState(false);

  // Load theme from localStorage on mount
  useEffect(() => {
    setMounted(true);
    const savedTheme = localStorage.getItem('theme') as Theme;
    if (savedTheme) {
      setTheme(savedTheme);
      document.documentElement.classList.remove('light', 'dark');
      document.documentElement.classList.add(savedTheme);
    } else {
      // Default to dark
      document.documentElement.classList.add('dark');
    }
  }, []);

  // Update theme in localStorage and document
  useEffect(() => {
    if (mounted) {
      console.log('Theme changed to:', theme); // Debug log
      localStorage.setItem('theme', theme);
      
      // Remove both classes first
      document.documentElement.classList.remove('light', 'dark');
      
      // Add the current theme class
      document.documentElement.classList.add(theme);
      
      // Force body background update
      if (theme === 'light') {
        document.body.style.backgroundColor = '#f8f9fa';
        document.body.style.color = '#1a1a1a';
      } else {
        document.body.style.backgroundColor = '#0B0F14';
        document.body.style.color = '#E6E6E6';
      }
      
      console.log('Document classes:', document.documentElement.classList.toString()); // Debug log
    }
  }, [theme, mounted]);

  const toggleTheme = () => {
    console.log('Toggling theme from:', theme); // Debug log
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  // Prevent flash of unstyled content
  if (!mounted) {
    return <>{children}</>;
  }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
}