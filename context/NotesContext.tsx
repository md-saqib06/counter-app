import { getNotes, saveNotes } from '@/storage/notesStorage';
import { NotesContextType, NoteType } from '@/types/NoteTypes';
import React, { createContext, useContext, useEffect, useState } from 'react';

const NotesContext = createContext<NotesContextType | undefined>(undefined);

export const NotesProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [notes, setNotes] = useState<NoteType[]>([]);

    useEffect(() => {
        getNotes().then(setNotes);
    }, []);

    useEffect(() => {
        saveNotes(notes);
    }, [notes]);

    const deleteNote = (id: number) => {
        setNotes((prev) => prev.filter(note => note.id !== id));
    }

    return (
        <NotesContext.Provider value={{ notes, setNotes, deleteNote }}>
            {children}
        </NotesContext.Provider>
    );
};

export const useNotes = () => {
    const context = useContext(NotesContext);
    if (!context) {
        throw new Error('useNotes must be used within NotesProvider');
    }
    return context;
};
