'use client';
import { useTheme } from '../app/context/ThemeContext';
import { Moon, Sun, Check } from 'lucide-react';
import { Dropdown } from 'react-bootstrap';

export default function ThemeMenu() {
  const { theme, setTheme } = useTheme();

  return (
    <>
      <Dropdown.Header className="text-sm text-gray-500 dark:text-gray-400">
        Theme
      </Dropdown.Header>
      
      {/* Dark Theme Option */}
      <Dropdown.Item
        onClick={() => setTheme('dark')}
        className="flex items-center justify-between gap-3 px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer"
      >
        <div className="flex items-center gap-3">
          <Moon className="w-4 h-4" />
          <span>Dark</span>
        </div>
        {theme === 'dark' && <Check className="w-4 h-4 text-blue-500" />}
      </Dropdown.Item>

      {/* Light Theme Option */}
      <Dropdown.Item
        onClick={() => setTheme('light')}
        className="flex items-center justify-between gap-3 px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer"
      >
        <div className="flex items-center gap-3">
          <Sun className="w-4 h-4" />
          <span>Light</span>
        </div>
        {theme === 'light' && <Check className="w-4 h-4 text-blue-500" />}
      </Dropdown.Item>

      <Dropdown.Divider />
    </>
  );
}