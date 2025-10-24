export type NoteType = {
    id: number
    title: string
    content: string
    dateCreated: string
}

export type NotesContextType = {
    notes: NoteType[]
    setNotes: React.Dispatch<React.SetStateAction<NoteType[]>>
    deleteNote: (id: number) => void
}
