import { NoteType } from "@/types/NoteTypes";
import AsyncStorage from "@react-native-async-storage/async-storage";

const NOTES_KEY = "notes_v1";

export const getNotes = async (): Promise<NoteType[]> => {
    try {
        const jsonValue = await AsyncStorage.getItem(NOTES_KEY);
        return jsonValue ? JSON.parse(jsonValue) : [];
    } catch (e) {
        console.warn("Failed to load notes", e);
        return [];
    }
};

export const saveNotes = async (notes: NoteType[]): Promise<void> => {
    try {
        await AsyncStorage.setItem(NOTES_KEY, JSON.stringify(notes));
    } catch (e) {
        console.warn("Failed to save notes", e);
    }
};
