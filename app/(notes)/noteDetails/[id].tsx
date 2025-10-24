import { useNotes } from '@/context/NotesContext'
import { NoteType } from '@/types/NoteTypes'
import { MaterialIcons } from '@expo/vector-icons'
import { useLocalSearchParams, useRouter } from 'expo-router/build/hooks'
import React, { useEffect, useState } from 'react'
import { Modal, Text, TextInput, TouchableOpacity, View } from 'react-native'
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context'

const NoteDetails = () => {
    const router = useRouter();
    const id = useLocalSearchParams()
    const { notes, setNotes, deleteNote } = useNotes();
    const [note, setNote] = useState<NoteType>();
    const [isDeleteModalVisible, setIsDeleteModalVisible] = useState(false);

    useEffect(() => {
        setNote(notes.find(n => n.id.toString() === id.id));
    }, [notes, id.id])

    return (
        <SafeAreaProvider>
            <SafeAreaView className="flex-1 p-4">

                <View className='flex-row justify-between items-center mb-4 px-2'>
                    <TouchableOpacity onPress={() => router.back()}>
                        <View className='flex-row items-center'>
                            <MaterialIcons name="arrow-back-ios-new" size={16} color="black" />
                            <Text className='font-medium text-lg'>
                                Back
                            </Text>
                        </View>
                    </TouchableOpacity>

                    <TouchableOpacity onPress={() => {
                        setIsDeleteModalVisible(true);
                    }
                    }>
                        <MaterialIcons name='delete-outline' size={20} color="black" />
                    </TouchableOpacity>
                </View>

                <TextInput
                    value={note?.title}
                    onChangeText={(text) => {
                        if (note) {
                            const updatedNote = { ...note, title: text };
                            setNote(updatedNote);
                            setNotes(notes.map(n => n.id === note.id ? updatedNote : n));
                        }
                    }}
                    placeholder='Title'
                    className='text-3xl font-semibold text-primary px-4 py-2 rounded-md mb-2'
                />
                <TextInput
                    value={note?.content}
                    onChangeText={(text) => {
                        if (note) {
                            const updatedNote = { ...note, content: text };
                            setNote(updatedNote);
                            setNotes(notes.map(n => n.id === note.id ? updatedNote : n));
                        }
                    }}
                    multiline
                    placeholder='Note'
                    className='text-xl font-medium text-secondary px-4 py-2 rounded-md'
                />

                <Modal transparent={true} animationType="slide" visible={isDeleteModalVisible}>
                    <View className='flex-1 justify-center items-center bg-black/50 p-4'>
                        <View className='bg-white rounded-xl'>
                            <Text className='p-4 mt-2 mb-4'>
                                Are you sure you want to delete this note?
                            </Text>
                            <View className='flex-row justify-between items-center'>
                                <TouchableOpacity
                                    onPress={() => setIsDeleteModalVisible(false)}
                                    className='bg-gray-300 flex-1 rounded-bl-xl'
                                >
                                    <Text className='text-gray-700 text-center p-3'>
                                        Cancel
                                    </Text>
                                </TouchableOpacity>
                                <TouchableOpacity
                                    onPress={() => {
                                        deleteNote(note?.id!)
                                        setIsDeleteModalVisible(false);
                                        router.back()
                                    }}
                                    className='bg-red-300 flex-1 rounded-br-xl'
                                >
                                    <Text className='text-red-700 text-center p-3'>
                                        Delete
                                    </Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    </View>
                </Modal>

            </SafeAreaView>
        </SafeAreaProvider>
    )
}

export default NoteDetails