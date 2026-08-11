import React, { useState, useEffect, useCallback } from 'react';
import { Plus, Trash2, FileText, Cloud, CloudOff, Loader2, Save } from 'lucide-react';
import { api } from '../api/apiClient';

interface Note {
  id: string;
  title: string;
  content: string;
  updatedAt?: number;
  isTemp?: boolean;
}

const formatDate = (ts?: number) => {
  if (!ts) return '';
  const d = new Date(ts);
  const now = new Date();
  const diffMs = now.getTime() - ts;
  const diffMin = Math.floor(diffMs / 60000);
  if (diffMin < 1) return 'Just now';
  if (diffMin < 60) return `${diffMin}m ago`;
  if (d.toDateString() === now.toDateString()) return `Today ${d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;
  return d.toLocaleDateString([], { month: 'short', day: 'numeric' });
};

export const Notes: React.FC = () => {
  const [notes, setNotes] = useState<Note[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState('');

  // Fetch notes on mount
  useEffect(() => {
    let isMounted = true;
    const fetchNotes = async () => {
      try {
        const res = await api.getAll('notes');
        if (isMounted) {
          const docs = res.documents || [];
          setNotes(docs);
          if (docs.length > 0) setActiveId(docs[0].id);
          setLoading(false);
        }
      } catch (err) {
        console.error(err);
        if (isMounted) {
          setError('Failed to load notes from cloud.');
          setLoading(false);
        }
      }
    };
    fetchNotes();
    return () => { isMounted = false; };
  }, []);

  const activeNote = notes.find((n) => n.id === activeId) ?? null;

  const createNote = async () => {
    const tempId = `temp-${Date.now()}`;
    const newNote: Note = {
      id: tempId,
      title: 'Untitled Note',
      content: '',
      updatedAt: Date.now(),
      isTemp: true,
    };
    
    // Optimistic UI Update
    setNotes((prev) => [newNote, ...prev]);
    setActiveId(tempId);

    try {
      const res = await api.create('notes', { title: newNote.title, content: newNote.content });
      setNotes((prev) => prev.map((n) => 
        n.id === tempId ? { ...n, id: res.documentId, isTemp: false } : n
      ));
      setActiveId((prevId) => prevId === tempId ? res.documentId : prevId);
    } catch (err) {
      console.error(err);
      // Remove temp note if it fails
      setNotes((prev) => prev.filter((n) => n.id !== tempId));
      setActiveId((prevId) => prevId === tempId ? null : prevId);
      alert('Failed to create note in the cloud.');
    }
  };

  const deleteNote = (id: string, isTemp?: boolean) => {
    // Optimistic UI
    const updated = notes.filter((n) => n.id !== id);
    setNotes(updated);
    if (activeId === id) {
      setActiveId(updated.length > 0 ? updated[0].id : null);
    }

    if (!isTemp) {
      api.delete('notes', id).catch(err => {
        console.error('Delete failed:', err);
        alert('Failed to delete note from the cloud.');
      });
    }
  };

  const updateNote = useCallback(
    (field: 'title' | 'content', value: string) => {
      setSaved(false);
      setNotes((prev) =>
        prev.map((n) =>
          n.id === activeId ? { ...n, [field]: value, updatedAt: Date.now() } : n
        )
      );
    },
    [activeId]
  );

  const saveToCloud = async () => {
    if (!activeNote || activeNote.isTemp) return;
    setSaving(true);
    try {
      await api.update('notes', activeNote.id, {
        title: activeNote.title,
        content: activeNote.content,
      });
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } catch (err) {
      console.error(err);
      alert('Failed to save to cloud.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="flex-1 flex overflow-hidden bg-yellow-50 text-slate-800">
      {/* Sidebar */}
      <div className="w-56 flex-shrink-0 bg-yellow-100 border-r border-yellow-200 flex flex-col">
        {/* Header */}
        <div className="h-12 flex items-center justify-between px-3 border-b border-yellow-200">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-sm text-slate-700">Notes</span>
            {!error && !loading && (
              <span title="Cloud Synced">
                <Cloud size={14} className="text-blue-500" />
              </span>
            )}
            {error && (
              <span title={error}>
                <CloudOff size={14} className="text-red-500" />
              </span>
            )}
          </div>
          <button
            onClick={createNote}
            className="w-7 h-7 rounded-full bg-yellow-400 hover:bg-yellow-500 flex items-center justify-center transition-colors shadow-sm"
            title="Create Note"
          >
            <Plus size={16} className="text-white" />
          </button>
        </div>

        {/* Note List */}
        <div className="flex-1 overflow-y-auto">
          {loading ? (
            <div className="flex justify-center mt-10">
              <Loader2 className="animate-spin text-yellow-600/50" size={24} />
            </div>
          ) : notes.length === 0 ? (
            <div className="p-4 text-center text-slate-400 text-sm mt-8">
              <FileText size={32} className="mx-auto mb-2 opacity-40" />
              <p>No notes yet</p>
              <button
                onClick={createNote}
                className="mt-2 text-yellow-600 hover:text-yellow-700 font-medium text-xs"
              >
                Create one →
              </button>
            </div>
          ) : (
            notes.map((note) => (
              <div
                key={note.id}
                onClick={() => setActiveId(note.id)}
                className={`relative group px-4 py-3 cursor-pointer border-b border-yellow-200/70 transition-colors ${
                  activeId === note.id ? 'bg-yellow-300/60' : 'hover:bg-yellow-200/50'
                }`}
              >
                <div className="flex justify-between items-start">
                  <p className="font-medium text-sm text-slate-800 truncate pr-4">
                    {note.title || 'Untitled Note'}
                  </p>
                  {note.isTemp && <span className="text-[9px] bg-blue-500/10 text-blue-600 px-1.5 py-0.5 rounded font-bold">SYNCING</span>}
                </div>
                <p className="text-xs text-slate-500 mt-1 truncate">
                  {note.content ? note.content.slice(0, 30) : 'No text'}
                </p>
                <button
                  onClick={(e) => { e.stopPropagation(); deleteNote(note.id, note.isTemp); }}
                  className="absolute right-2 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 p-1.5 rounded hover:bg-red-100 text-red-400 hover:text-red-600 transition-all bg-yellow-100/80 backdrop-blur-sm"
                  title="Delete Note"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Editor */}
      {activeNote ? (
        <div className="flex-1 flex flex-col overflow-hidden relative">
          
          {/* Editor Header Actions */}
          <div className="absolute top-4 right-4 z-10 flex items-center gap-2">
             <span className="text-xs text-slate-400 mr-2">
                {formatDate(activeNote.updatedAt)}
             </span>
             <button
               onClick={saveToCloud}
               disabled={saving || activeNote.isTemp || saved}
               className={`flex items-center gap-1.5 px-3 py-1.5 border rounded-lg text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-sm ${
                 saved 
                   ? 'bg-green-50 border-green-200 text-green-600' 
                   : 'bg-white border-slate-200 hover:bg-slate-50 text-slate-600'
               }`}
             >
               {saving ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />}
               {saving ? 'Saving...' : saved ? 'Saved!' : 'Save to Cloud'}
             </button>
          </div>

          {/* Title Input */}
          <input
            key={activeNote.id + '-title'}
            defaultValue={activeNote.title}
            onChange={(e) => updateNote('title', e.target.value)}
            placeholder="Note title..."
            className="w-full px-8 pt-8 pb-4 pr-40 text-3xl font-bold text-slate-800 bg-transparent outline-none border-none"
          />
          
          {/* Content Textarea */}
          <textarea
            key={activeNote.id + '-content'}
            defaultValue={activeNote.content}
            onChange={(e) => updateNote('content', e.target.value)}
            placeholder="Start writing..."
            className="flex-1 px-8 py-2 text-base text-slate-700 bg-transparent outline-none border-none resize-none leading-relaxed font-serif"
          />
        </div>
      ) : (
        <div className="flex-1 flex items-center justify-center text-slate-300 flex-col gap-3">
          <Cloud size={48} className="opacity-30" />
          <p className="text-sm">Select a note or create a new one to sync to the cloud.</p>
          <button
            onClick={createNote}
            className="px-4 py-2 bg-yellow-400 text-white rounded-lg text-sm hover:bg-yellow-500 transition-colors shadow-sm font-medium"
          >
            New Note
          </button>
        </div>
      )}
    </div>
  );
};
