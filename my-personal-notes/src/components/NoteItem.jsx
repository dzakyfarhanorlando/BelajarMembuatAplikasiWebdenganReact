import React from 'react';
import { showFormattedDate } from '../utils';

// ✅ komponen tombol reusable
function NoteActionButton({ variant, onClick, children, testId }) {
  return (
    <button
      className={`note-item__${variant}-button`}
      type="button"
      onClick={onClick}
      data-testid={testId}
    >
      {children}
    </button>
  );
}

function NoteItem({ note, onDelete, onArchive }) {
  return (
    <div
      className="note-item"
      data-testid="note-item"
      data-note-id={note?.id}
    >
      <div className="note-item__content" data-testid="note-item-content">
        
        {/* ✅ tampilkan judul */}
        <h3 className="note-item__title" data-testid="note-item-title">
          {note.title}
        </h3>

        {/* ✅ format tanggal */}
        <p className="note-item__date" data-testid="note-item-date">
          {showFormattedDate(note.createdAt)}
        </p>

        {/* ✅ tampilkan isi */}
        <p className="note-item__body" data-testid="note-item-body">
          {note.body}
        </p>
      </div>

      <div className="note-item__action" data-testid="note-item-action">
        
        {/* ✅ tombol delete */}
        <NoteActionButton
          variant="delete"
          onClick={() => onDelete(note.id)}
          testId="note-item-delete-button"
        >
          Delete
        </NoteActionButton>

        {/* ✅ tombol archive / unarchive */}
        <NoteActionButton
          variant="archive"
          onClick={() => onArchive(note.id)}
          testId="note-item-archive-button"
        >
          {note.archived ? 'Pindahkan' : 'Arsipkan'}
        </NoteActionButton>

      </div>
    </div>
  );
}

export default NoteItem;