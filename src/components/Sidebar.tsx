import { motion } from 'motion/react';
import { Search, Plus, Hash, LayoutGrid, Moon, Sun, Trash2, Edit3, NotebookPen, Settings, Menu, X as CloseIcon } from 'lucide-react';
import { Category, AppSettings } from '../types';
import { useState } from 'react';

interface SidebarProps {
  activeCategory: Category;
  setActiveCategory: (cat: Category) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  isDarkMode: boolean;
  toggleDarkMode: () => void;
  onNewNote: () => void;
  appSettings: AppSettings;
  onOpenSettings: () => void;
}

export default function Sidebar({
  activeCategory,
  setActiveCategory,
  searchQuery,
  setSearchQuery,
  isDarkMode,
  toggleDarkMode,
  onNewNote,
  appSettings,
  onOpenSettings
}: SidebarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const categories: Category[] = ['All', 'Work', 'Personal', 'Ideas', 'Urgent'];

  const handleCategoryClick = (cat: Category) => {
    setActiveCategory(cat);
    setIsOpen(false);
  };

  return (
    <>
      {/* Mobile Header */}
      <header className="lg:hidden fixed top-0 left-0 right-0 h-16 glass z-40 flex items-center justify-between px-4 border-b">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 gradient-bg rounded-lg flex items-center justify-center overflow-hidden">
            {appSettings.appLogo ? (
              <img src={appSettings.appLogo} alt="App Logo" className="w-full h-full object-cover" />
            ) : (
              <NotebookPen className="text-white" size={18} />
            )}
          </div>
          <h1 className="text-lg font-bold gradient-text truncate max-w-[150px]">
            {appSettings.appName}
          </h1>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={toggleDarkMode}
            className="p-2 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors"
          >
            {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button
            onClick={() => setIsOpen(true)}
            className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
          >
            <Menu size={20} />
          </button>
        </div>
      </header>

      {/* Overlay for mobile */}
      {isOpen && (
        <div 
          className="lg:hidden fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar Content */}
      <aside className={`
        fixed left-0 top-0 h-screen glass border-r flex flex-col p-6 z-50 transition-transform duration-300 lg:translate-x-0 lg:w-72
        ${isOpen ? 'translate-x-0 w-[280px]' : '-translate-x-full w-72'}
      `}>
        <div className="flex items-center justify-between mb-10">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 gradient-bg rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/30 overflow-hidden">
              {appSettings.appLogo ? (
                <img src={appSettings.appLogo} alt="App Logo" className="w-full h-full object-cover" />
              ) : (
                <NotebookPen className="text-white" size={22} />
              )}
            </div>
            <h1 className="text-xl font-bold tracking-tight gradient-text">
              {appSettings.appName}
            </h1>
          </div>
          <div className="flex items-center gap-1">
            <button
              onClick={() => setIsOpen(false)}
              className="lg:hidden p-2 rounded-xl hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors"
            >
              <CloseIcon size={18} className="text-slate-500" />
            </button>
            <button
              onClick={toggleDarkMode}
              className="hidden lg:block p-2 rounded-xl hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors"
              aria-label="Toggle Dark Mode"
            >
              {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <button
              onClick={onOpenSettings}
              className="p-2 rounded-xl hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors"
              aria-label="Open Settings"
            >
              <Settings size={18} className="text-slate-500" />
            </button>
          </div>
        </div>

        <div className="relative mb-8">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input
            type="text"
            placeholder="Search notes..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 border-none focus:ring-2 focus:ring-indigo-500 transition-all outline-none text-sm"
          />
        </div>

        <button
          onClick={() => {
            onNewNote();
            setIsOpen(false);
          }}
          className="flex items-center justify-center gap-2 w-full py-3 gradient-bg hover:opacity-90 text-white rounded-xl font-medium shadow-lg shadow-indigo-500/30 transition-all active:scale-95 mb-10"
        >
          <Plus size={20} />
          New Note
        </button>

        <div className="space-y-1 overflow-y-auto">
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4 px-2">Categories</p>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => handleCategoryClick(cat)}
              className={`flex items-center gap-3 w-full px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                activeCategory === cat
                  ? 'bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400'
                  : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              {cat === 'All' ? <LayoutGrid size={18} /> : <Hash size={18} />}
              {cat}
            </button>
          ))}
        </div>

        <div className="mt-auto pt-6 border-t border-slate-200 dark:border-slate-800">
          <p className="text-xs text-slate-400 text-center italic">
            Saved locally on your device
          </p>
        </div>
      </aside>
    </>
  );
}
