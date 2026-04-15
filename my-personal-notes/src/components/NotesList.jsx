import React from 'react';
import NoteItem from './NoteItem';

function NotesList({ notes, onDelete, onArchive, dataTestId = 'notes-list' }) {
  // ✅ [Basic] cek apakah ada catatan
  const hasNotes = notes && notes.length > 0;

  if (!hasNotes) {
    return (
      <div className="notes-list" data-testid={dataTestId}>
        {/* ✅ pesan jika kosong */}
        <p
          className="notes-list__empty-message"
          data-testid={`${dataTestId}-empty`}
        >
          Tidak ada catatan
        </p>
      </div>
    );
  }

  // ✅ [Advanced] grouping berdasarkan bulan-tahun
  const groupedNotes = notes.reduce((groups, note) => {
    const date = new Date(note.createdAt);
    const key = `${date.getFullYear()}-${date.getMonth()}`;

    if (!groups[key]) {
      groups[key] = [];
    }

    groups[key].push(note);
    return groups;
  }, {});

  return (
    <div className="notes-list" data-testid={dataTestId}>
      {/* render per grup */}
      {Object.keys(groupedNotes).map((groupKey) => {
        const group = groupedNotes[groupKey];

        const date = new Date(group[0].createdAt);
        const label = date.toLocaleString('id-ID', {
          month: 'long',
          year: 'numeric',
        });

        return (
          <section className="notes-group" key={groupKey}>
            <h3>{label}</h3>

            {group.map((note) => (
              <NoteItem
                key={note.id}
                note={note}
                onDelete={onDelete}
                onArchive={onArchive}
              />
            ))}
          </section>
        );
      })}
    </div>
  );
}

export default NotesList;