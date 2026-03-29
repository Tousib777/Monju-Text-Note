import { useState, useEffect } from 'react';
import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Check, Pin } from 'lucide-react';
import { Note, Category, CATEGORY_COLORS } from '../types';

interface NoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (note: Partial<Note>) => void;
  editingNote: Note | null;
}

export default function NoteModal({ isOpen, onClose, onSave, editingNote }: NoteModalProps) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState<Category>('Personal');
  const [color, setColor] = useState('#6366f1');
  const [isPinned, setIsPinned] = useState(false);

  const colors = [
    '#6366f1', // indigo
    '#8b5cf6', // violet
    '#ec4899', // pink
    '#ef4444', // red
    '#f59e0b', // amber
    '#10b981', // emerald
    '#06b6d4', // cyan
    '#3b82f6', // blue
  ];

  useEffect(() => {
    if (editingNote) {
      setTitle(editingNote.title);
      setContent(editingNote.content);
      setCategory(editingNote.category);
      setColor(editingNote.color || CATEGORY_COLORS[editingNote.category as keyof typeof CATEGORY_COLORS] || '#6366f1');
      setIsPinned(editingNote.isPinned || false);
    } else {
      setTitle('');
      setContent('');
      setCategory('Personal');
      setColor('#6366f1');
      setIsPinned(false);
    }
  }, [editingNote, isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      title,
      content,
      category,
      color,
      isPinned
    });
    onClose();
  };

  const wordCount = content.trim() ? content.trim().split(/\s+/).length : 0;
  const charCount = content.length;

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
        />
        
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="relative w-full max-w-2xl h-full lg:h-auto glass lg:rounded-3xl shadow-2xl overflow-hidden flex flex-col"
        >
          <form onSubmit={handleSubmit} className="p-6 lg:p-8 flex flex-col h-full">
            <div className="flex justify-between items-center mb-6 lg:mb-8">
              <div className="flex items-center gap-3">
                <h2 className="text-xl lg:text-2xl font-bold text-slate-800 dark:text-slate-100">
                  {editingNote ? 'Edit Note' : 'Create New Note'}
                </h2>
                <button
                  type="button"
                  onClick={() => setIsPinned(!isPinned)}
                  className={`p-2 rounded-xl transition-all ${
                    isPinned 
                      ? 'bg-indigo-100 dark:bg-indigo-900/40 text-indigo-600' 
                      : 'text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                  title={isPinned ? 'Unpin' : 'Pin to top'}
                >
                  <Pin size={20} className={isPinned ? 'fill-current' : ''} />
                </button>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            <div className="space-y-6 flex-1 overflow-y-auto pb-20 lg:pb-0">
              <div>
                <label className="block text-[10px] lg:text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">Title</label>
                <input
                  autoFocus
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Enter title..."
                  className="w-full bg-transparent text-lg lg:text-xl font-bold border-none focus:ring-0 outline-none text-black dark:text-white placeholder:text-slate-300 dark:placeholder:text-slate-700"
                />
              </div>

              <div>
                <label className="block text-[10px] lg:text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">Category</label>
                <div className="flex flex-wrap gap-2">
                  {(['Work', 'Personal', 'Ideas', 'Urgent'] as Category[]).map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => {
                        setCategory(cat);
                        setColor(CATEGORY_COLORS[cat as keyof typeof CATEGORY_COLORS]);
                      }}
                      className={`px-3 py-1.5 lg:px-4 lg:py-2 rounded-lg lg:rounded-xl text-xs lg:text-sm font-medium transition-all ${
                        category === cat
                          ? 'gradient-bg text-white shadow-lg shadow-indigo-500/20'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-500 hover:bg-slate-200 dark:hover:bg-slate-700'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-[10px] lg:text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">Custom Color</label>
                <div className="flex flex-wrap gap-3">
                  {colors.map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setColor(c)}
                      className={`w-8 h-8 rounded-full transition-all ${
                        color === c ? 'ring-4 ring-offset-2 ring-indigo-500 scale-110' : 'hover:scale-110'
                      }`}
                      style={{ backgroundColor: c }}
                    />
                  ))}
                </div>
              </div>

              <div className="flex-1 flex flex-col min-h-[200px]">
                <div className="flex justify-between items-center mb-2">
                  <label className="block text-[10px] lg:text-xs font-bold uppercase tracking-widest text-slate-400">Content</label>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard.writeText(content);
                      }}
                      className="text-[10px] font-bold uppercase tracking-tight text-indigo-500 hover:text-indigo-600 transition-colors"
                    >
                      Copy
                    </button>
                    <button
                      type="button"
                      onClick={() => setContent('')}
                      className="text-[10px] font-bold uppercase tracking-tight text-red-500 hover:text-red-600 transition-colors"
                    >
                      Clear
                    </button>
                  </div>
                </div>
                <textarea
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="Start typing your thoughts..."
                  className="w-full flex-1 bg-transparent border-none focus:ring-0 outline-none resize-none text-sm lg:text-base text-black dark:text-white font-medium leading-relaxed"
                />
              </div>
            </div>

            <div className="mt-auto pt-6 lg:mt-10 flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-t lg:border-none">
              <div className="flex items-center gap-4 text-xs font-medium text-slate-400">
                <span>{wordCount} {wordCount === 1 ? 'word' : 'words'}</span>
                <span>{charCount} {charCount === 1 ? 'character' : 'characters'}</span>
                {editingNote && (
                  <span className="hidden lg:inline">Last edited: {new Date(editingNote.updatedAt).toLocaleTimeString()}</span>
                )}
              </div>
              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 lg:px-6 py-2.5 lg:py-3 rounded-lg lg:rounded-xl font-medium text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-sm lg:text-base"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex items-center gap-2 px-6 lg:px-8 py-2.5 lg:py-3 gradient-bg hover:opacity-90 text-white rounded-lg lg:rounded-xl font-bold shadow-lg shadow-indigo-500/30 transition-all active:scale-95 text-sm lg:text-base"
                >
                  <Check size={20} />
                  {editingNote ? 'Update' : 'Save'}
                </button>
              </div>
            </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
