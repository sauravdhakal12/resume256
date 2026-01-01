'use client';

import { useState } from 'react';
import { Textarea } from '@/components/ui';

interface BulletPointEditorProps {
  bullets: string[];
  onChange: (bullets: string[]) => void;
  placeholder?: string;
  label?: string;
  maxBullets?: number;
}

export default function BulletPointEditor({
  bullets,
  onChange,
  placeholder = 'Add a bullet point...',
  label = 'Description',
  maxBullets = 5,
}: BulletPointEditorProps) {
  const [newBullet, setNewBullet] = useState('');
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [editingText, setEditingText] = useState('');

  const handleAddBullet = () => {
    const trimmed = newBullet.trim();
    if (trimmed && bullets.length < maxBullets) {
      onChange([...bullets, trimmed]);
      setNewBullet('');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleAddBullet();
    }
  };

  const handleRemoveBullet = (index: number) => {
    onChange(bullets.filter((_, i) => i !== index));
  };

  const handleMoveBullet = (index: number, direction: 'up' | 'down') => {
    const newBullets = [...bullets];
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    
    if (targetIndex >= 0 && targetIndex < bullets.length) {
      [newBullets[index], newBullets[targetIndex]] = [newBullets[targetIndex], newBullets[index]];
      onChange(newBullets);
    }
  };

  const startEditing = (index: number) => {
    setEditingIndex(index);
    setEditingText(bullets[index]);
  };

  const saveEdit = () => {
    if (editingIndex !== null) {
      const trimmed = editingText.trim();
      if (trimmed) {
        const newBullets = [...bullets];
        newBullets[editingIndex] = trimmed;
        onChange(newBullets);
      } else {
        // If empty, remove the bullet
        handleRemoveBullet(editingIndex);
      }
      setEditingIndex(null);
      setEditingText('');
    }
  };

  const cancelEdit = () => {
    setEditingIndex(null);
    setEditingText('');
  };

  const handleEditKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      saveEdit();
    } else if (e.key === 'Escape') {
      e.preventDefault();
      cancelEdit();
    }
  };

  return (
    <div>
      <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-3">
        {label}
      </label>

      {/* Bullet List */}
      {bullets.length > 0 && (
        <div className="mb-4 space-y-2">
          {bullets.map((bullet, index) => (
            <div
              key={index}
              className="group relative flex items-start gap-3 p-3 bg-gradient-to-r from-gray-50 to-white dark:from-gray-700/50 dark:to-gray-800/50 rounded-xl border-2 border-gray-200 dark:border-gray-600 hover:border-brand-accent-light dark:hover:border-brand-accent-hover transition-all duration-200 hover:shadow-md"
            >
              {/* Bullet Point Icon */}
              <div className="flex-shrink-0 mt-1">
                <div className="w-2 h-2 rounded-full bg-brand-accent dark:bg-brand-accent-light"></div>
              </div>

              {/* Content */}
              {editingIndex === index ? (
                <div className="flex-1 space-y-2">
                  <textarea
                    autoFocus
                    value={editingText}
                    onChange={(e) => setEditingText(e.target.value)}
                    onKeyDown={handleEditKeyDown}
                    rows={2}
                    className="w-full border-2 rounded-xl px-4 py-2.5 bg-white/50 dark:bg-gray-700/50 backdrop-blur-sm text-gray-700 dark:text-gray-300 placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:border-transparent transition-all duration-200 font-normal resize-vertical text-sm border-brand-accent-light dark:border-brand-accent-hover focus:ring-brand-accent"
                  />
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={saveEdit}
                      className="px-3 py-1 text-xs font-bold bg-success-hover hover:bg-success-hover text-white rounded-lg transition-colors duration-200"
                    >
                      Save
                    </button>
                    <button
                      type="button"
                      onClick={cancelEdit}
                      className="px-3 py-1 text-xs font-bold bg-gray-500 hover:bg-gray-600 text-white rounded-lg transition-colors duration-200"
                    >
                      Cancel
                    </button>
                    <span className="text-xs text-gray-500 dark:text-gray-400 ml-2">
                      Press Enter to save, Esc to cancel
                    </span>
                  </div>
                </div>
              ) : (
                <>
                  <div className="flex-1 text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
                    {bullet}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    {/* Edit Button */}
                    <button
                      type="button"
                      onClick={() => startEditing(index)}
                      className="p-1.5 hover:bg-brand-primary/10 dark:hover:bg-brand-primary-hover/50 rounded-lg transition-colors duration-200 text-brand-primary-hover dark:text-brand-primary-light"
                      title="Edit"
                      aria-label="Edit bullet point"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                      </svg>
                    </button>

                    {/* Move Up Button */}
                    <button
                      type="button"
                      onClick={() => handleMoveBullet(index, 'up')}
                      disabled={index === 0}
                      className="p-1.5 hover:bg-brand-accent/10 dark:hover:bg-brand-accent-hover/50 rounded-lg transition-colors duration-200 text-brand-accent-hover dark:text-brand-accent-light disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:bg-transparent"
                      title="Move up"
                      aria-label="Move bullet point up"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                      </svg>
                    </button>

                    {/* Move Down Button */}
                    <button
                      type="button"
                      onClick={() => handleMoveBullet(index, 'down')}
                      disabled={index === bullets.length - 1}
                      className="p-1.5 hover:bg-brand-accent/10 dark:hover:bg-brand-accent-hover/50 rounded-lg transition-colors duration-200 text-brand-accent-hover dark:text-brand-accent-light disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:bg-transparent"
                      title="Move down"
                      aria-label="Move bullet point down"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>

                    {/* Delete Button */}
                    <button
                      type="button"
                      onClick={() => handleRemoveBullet(index)}
                      className="p-1.5 hover:bg-danger/10 dark:hover:bg-danger-hover/50 rounded-lg transition-colors duration-200 text-danger-hover dark:text-danger"
                      title="Delete"
                      aria-label="Delete bullet point"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Add New Bullet Input */}
      {bullets.length < maxBullets && (
        <div className="space-y-2">
          <div className="relative">
            <Textarea
              placeholder={placeholder}
              value={newBullet}
              onChange={(e) => setNewBullet(e.target.value)}
              onKeyDown={handleKeyDown}
              rows={2}
              fullWidth
            />
          </div>
          <div className="flex items-center justify-end gap-3 mt-2 text-xs text-gray-500 dark:text-gray-400">
            <span className="flex items-center gap-1">
              <kbd className="px-2 py-1 font-bold bg-gray-100 dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg">Enter</kbd>
              to add
            </span>
            <span className="flex items-center gap-1">
              <kbd className="px-2 py-1 font-bold bg-gray-100 dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg">Shift+Enter</kbd>
              for new line
            </span>
            <span>{bullets.length}/{maxBullets}</span>
          </div>
        </div>
      )}
    </div>
  );
}
