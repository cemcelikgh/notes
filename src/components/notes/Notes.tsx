'use client';

import { addAllNotes, removeNote, selectNotes }
  from '../../lib/features/notesSlice';
import { Note } from '@/types/types';
import { selectSearchValue } from '@/lib/features/searchSlice';
import { useAppDispatch, useAppSelector } from '@/lib/hooks';
import { useEffect } from 'react';
import XmarkSolidFull from './XmarkSolid';

function Notes() {

  const notes = useAppSelector(selectNotes);
  const searchValue = useAppSelector(selectSearchValue);
  const dispatch = useAppDispatch();

  const filteredNotesIds =
    searchValue === ''
    ? notes.ids
    : notes.ids.filter(noteId =>
      notes.entities[noteId].note.toLowerCase()
        .includes(searchValue.toLowerCase())
      );

  const handleRemove = (id: string) => {
    dispatch(removeNote(id));
    const notesSFLS = localStorage.getItem('notes');
    const notesAFLS = notesSFLS ? JSON.parse(notesSFLS) : [];
    const remainedNotes = notesAFLS.filter((note: Note) => note.id !== id);
    localStorage.setItem('notes', JSON.stringify(remainedNotes));
  };

  useEffect(() => {
    const notesSFLS = localStorage.getItem('notes');
    const notesAFLS = notesSFLS ? JSON.parse(notesSFLS) : [];
    dispatch(addAllNotes(notesAFLS));
  }, [dispatch]);

  return (
    <section id="notes">
      {filteredNotesIds.map(id =>
      <div
        className={`note ${notes.entities[id].color}`}
        key={id}
      >
        <div
          className="remove"
          onClick={() => { handleRemove(id) }}
        >
          <XmarkSolidFull />
        </div>
        <p>
          {notes.entities[id].note}
        </p>
      </div>)}
    </section>
  );

}

export default Notes;
