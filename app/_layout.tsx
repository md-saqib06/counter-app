import { NotesProvider } from "@/context/NotesContext";
import { Stack } from "expo-router";
import "./globals.css";

export default function RootLayout() {
  return (
    <NotesProvider>
      <Stack
        screenOptions={{
          headerShown: false
        }}
      />
    </NotesProvider>

  );
}
