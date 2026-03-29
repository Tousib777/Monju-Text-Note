import { useState, useEffect, useMemo } from 'react';
import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { LayoutGrid } from 'lucide-react';
import Sidebar from './components/Sidebar';
import NoteCard from './components/NoteCard';
import NoteModal from './components/NoteModal';
import SettingsModal from './components/SettingsModal';
import { Note, Category, AppSettings } from './types';

export default function App() {
  const [notes, setNotes] = useState<Note[]>(() => {
    const saved = localStorage.getItem('lumina-notes');
    return saved ? JSON.parse(saved) : [];
  });

  const [appSettings, setAppSettings] = useState<AppSettings>(() => {
    const saved = localStorage.getItem('lumina-settings');
    return saved ? JSON.parse(saved) : {
      appName: 'Monju Text Note',
      appLogo: null
    };
  });
  
  const [activeCategory, setActiveCategory] = useState<Category>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const saved = localStorage.getItem('lumina-theme');
    return saved ? saved === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
  });
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [editingNote, setEditingNote] = useState<Note | null>(null);
  const [noteToDelete, setNoteToDelete] = useState<string | null>(null);

  useEffect(() => {
    localStorage.setItem('lumina-notes', JSON.stringify(notes));
  }, [notes]);

  useEffect(() => {
    localStorage.setItem('lumina-settings', JSON.stringify(appSettings));
  }, [appSettings]);

  useEffect(() => {
    localStorage.setItem('lumina-theme', isDarkMode ? 'dark' : 'light');
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const filteredNotes = useMemo(() => {
    return notes
      .filter(note => {
        const matchesCategory = activeCategory === 'All' || note.category === activeCategory;
        const matchesSearch = note.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                             note.content.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
      })
      .sort((a, b) => {
        if (a.isPinned && !b.isPinned) return -1;
        if (!a.isPinned && b.isPinned) return 1;
        return b.updatedAt - a.updatedAt;
      });
  }, [notes, activeCategory, searchQuery]);

  const handleSaveNote = (noteData: Partial<Note>) => {
    if (editingNote) {
      setNotes(prev => prev.map(n => 
        n.id === editingNote.id 
          ? { ...n, ...noteData, updatedAt: Date.now() } as Note 
          : n
      ));
    } else {
      const newNote: Note = {
        id: crypto.randomUUID(),
        title: noteData.title || '',
        content: noteData.content || '',
        category: noteData.category || 'Personal',
        color: noteData.color || '#6366f1',
        isPinned: noteData.isPinned || false,
        updatedAt: Date.now(),
      };
      setNotes(prev => [newNote, ...prev]);
    }
    setIsModalOpen(false);
    setEditingNote(null);
  };

  const handleDeleteNote = (id: string) => {
    setNoteToDelete(id);
  };

  const confirmDelete = () => {
    if (noteToDelete) {
      setNotes(prev => prev.filter(n => n.id !== noteToDelete));
      setNoteToDelete(null);
    }
  };

  const handleEditNote = (note: Note) => {
    setEditingNote(note);
    setIsModalOpen(true);
  };

  return (
    <div className="min-h-screen flex bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      <Sidebar 
        activeCategory={activeCategory}
        setActiveCategory={setActiveCategory}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        isDarkMode={isDarkMode}
        toggleDarkMode={() => setIsDarkMode(!isDarkMode)}
        onNewNote={() => {
          setEditingNote(null);
          setIsModalOpen(true);
        }}
        appSettings={appSettings}
        onOpenSettings={() => setIsSettingsOpen(true)}
      />

      <main className="flex-1 lg:ml-72 p-6 lg:p-10 pt-24 lg:pt-10">
        <header className="mb-8 lg:mb-12 flex items-end justify-between">
          <div>
            <h2 className="text-3xl lg:text-4xl font-black gradient-text tracking-tight mb-2">
              {activeCategory === 'All' ? 'My Notes' : activeCategory}
            </h2>
            <p className="text-sm lg:text-base text-slate-500 dark:text-slate-400 font-medium">
              {filteredNotes.length} {filteredNotes.length === 1 ? 'note' : 'notes'} found
            </p>
          </div>
        </header>

        {filteredNotes.length > 0 ? (
          <motion.div 
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          >
            <AnimatePresence mode="popLayout">
              {filteredNotes.map(note => (
                <NoteCard 
                  key={note.id}
                  note={note}
                  onEdit={handleEditNote}
                  onDelete={handleDeleteNote}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <div className="h-[60vh] flex flex-col items-center justify-center text-center">
            <div className="w-24 h-24 bg-slate-100 dark:bg-slate-900 rounded-full flex items-center justify-center mb-6">
              <LayoutGrid className="text-slate-300 dark:text-slate-700" size={48} />
            </div>
            <h3 className="text-xl font-bold text-slate-400 dark:text-slate-600 mb-2">No notes found</h3>
            <p className="text-slate-400 dark:text-slate-700 max-w-xs">
              {searchQuery 
                ? `We couldn't find any notes matching "${searchQuery}"`
                : "Start capturing your ideas by creating your first note!"}
            </p>
          </div>
        )}
      </main>

      <NoteModal 
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingNote(null);
        }}
        onSave={handleSaveNote}
        editingNote={editingNote}
      />

      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        settings={appSettings}
        onSave={setAppSettings}
      />

      <AnimatePresence>
        {noteToDelete && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setNoteToDelete(null)}
              className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-md glass rounded-3xl p-8 shadow-2xl"
            >
              <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-4">Delete Note?</h3>
              <p className="text-slate-500 dark:text-slate-400 mb-8">
                This action cannot be undone. Are you sure you want to delete this note?
              </p>
              <div className="flex justify-end gap-3">
                <button
                  onClick={() => setNoteToDelete(null)}
                  className="px-6 py-2.5 rounded-xl font-medium text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={confirmDelete}
                  className="px-6 py-2.5 bg-red-600 hover:bg-red-700 text-white rounded-xl font-bold shadow-lg shadow-red-500/30 transition-all active:scale-95"
                >
                  Delete
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
