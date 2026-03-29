import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Trash2, Edit3, Calendar, Copy, Check, Pin } from 'lucide-react';
import { Note, CATEGORY_COLORS } from '../types';

interface NoteCardProps {
  note: Note;
  onEdit: (note: Note) => void;
  onDelete: (id: string) => void;
}

const NoteCard: React.FC<NoteCardProps> = ({ note, onEdit, onDelete }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(`${note.title}\n\n${note.content}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const formattedDate = new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(note.updatedAt));

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      whileHover={{ y: -4 }}
      className="glass-card rounded-2xl p-5 flex flex-col h-64 group relative overflow-hidden"
    >
      <div 
        className="absolute top-0 left-0 w-1 h-full" 
        style={{ backgroundColor: note.color || CATEGORY_COLORS[note.category as keyof typeof CATEGORY_COLORS] || '#cbd5e1' }}
      />
      
      <div className="flex justify-between items-start mb-3">
        <div className="flex items-center gap-2">
          <span 
            className="text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-500"
          >
            {note.category}
          </span>
          {note.isPinned && (
            <Pin size={12} className="text-indigo-500 fill-current" />
          )}
        </div>
        <div className="flex gap-1 md:opacity-0 md:group-hover:opacity-100 transition-opacity">
          <button
            onClick={handleCopy}
            className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 transition-colors"
            title="Copy Note"
          >
            {copied ? <Check size={16} className="text-green-500" /> : <Copy size={16} />}
          </button>
          <button
            onClick={() => onEdit(note)}
            className="p-1.5 rounded-lg hover:bg-blue-50 dark:hover:bg-blue-900/30 text-blue-600 transition-colors"
            title="Edit Note"
          >
            <Edit3 size={16} />
          </button>
          <button
            onClick={() => onDelete(note.id)}
            className="p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/30 text-red-600 transition-colors"
            title="Delete Note"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>

      <h3 className="text-lg font-bold mb-2 line-clamp-1 text-black dark:text-white">
        {note.title || 'Untitled Note'}
      </h3>
      
      <p className="text-sm text-black dark:text-white line-clamp-5 flex-grow leading-relaxed opacity-80">
        {note.content || 'No content...'}
      </p>

      <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center gap-2 text-[11px] text-slate-400 font-medium">
        <Calendar size={12} />
        {formattedDate}
      </div>
    </motion.div>
  );
};

export default NoteCard;
