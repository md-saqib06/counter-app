import { useNotes } from '@/context/NotesContext'
import { NoteType } from '@/types/NoteTypes'
import { Link } from 'expo-router'
import React from 'react'
import { FlatList, Modal, Text, TextInput, ToastAndroid, TouchableOpacity, View } from 'react-native'
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context'

const MyNotes = () => {
    const { notes, setNotes } = useNotes();
    const [isModalVisible, setIsModalVisible] = React.useState(false);
    const [noteTitle, setNoteTitle] = React.useState("");
    const [noteContent, setNoteContent] = React.useState("");


    const addNote = (title: string, content: string) => {
        if (title.trim() === "") {
            ToastAndroid.show("Title Required!", ToastAndroid.SHORT);
            return;
        }
        const note: NoteType = {
            id: notes.length + 1,
            title: title.trim(),
            content: content.trim(),
            dateCreated: new Date().toLocaleString('en-US', {
                year: 'numeric',
                month: 'short',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
            })
        }
        setNotes([...notes, note]);
        setIsModalVisible(false);
        setNoteTitle("");
        setNoteContent("");
        ToastAndroid.show("Note Added!", ToastAndroid.SHORT);
    }

    return (
        <SafeAreaProvider>
            <SafeAreaView className="flex-1 p-4 bg-white">

                {/* Header */}
                <View className='flex-row justify-between items-center'>
                    <Text className='text-4xl font-bold text-primary'>My Notes</Text>
                    <TouchableOpacity className='bg-blue-300 rounded-xl' onPress={() => setIsModalVisible(true)}>
                        <Text className='text-blue-700 font-semibold px-4 py-2'>+</Text>
                    </TouchableOpacity>
                </View>
                <View className='border-b border-gray-300 my-2' />

                {/* Notes List */}
                <View>
                    <FlatList
                        data={notes}
                        keyExtractor={(item) => item.id.toString()}
                        numColumns={2}
                        renderItem={({ item }) => (
                            <View className='bg-gray-300 rounded-xl p-2 m-2 justify-between flex-1'>
                                <Link href={{
                                    pathname: '/noteDetails/[id]', params: { id: item.id.toString() }
                                }}>
                                    <View>
                                        <Text className='text-gray-700 font-semibold'>{item.title}</Text>
                                        <View className='border-b' />
                                        <Text className='text-gray-500 text-sm font-medium'>{item.dateCreated}</Text>
                                        {/* <TouchableOpacity onPress={() => deleteNote(item.id)}>
                                            <Text>Delete</Text>
                                        </TouchableOpacity> */}
                                    </View>
                                </Link>
                            </View>
                        )}
                    />
                </View>

                {/* Add Notes Modal */}
                <Modal
                    visible={isModalVisible}
                    animationType="slide"
                    transparent={true}
                >
                    <View className='flex-1 justify-center items-center bg-black/50'>
                        <View className='bg-white w-11/12 rounded-lg shadow-lg'>
                            <View className='flex-row justify-between items-center p-4 border-b border-gray-300'>
                                <Text>
                                    Add New Note
                                </Text>
                                <TouchableOpacity onPress={() => {
                                    setNoteTitle("");
                                    setNoteContent("");
                                    setIsModalVisible(false)
                                }}>
                                    <Text>
                                        X
                                    </Text>
                                </TouchableOpacity>
                            </View>
                            <View className='p-4'>
                                <Text>Title</Text>
                                <TextInput
                                    className='border border-gray-300 rounded-lg p-2 mb-4'
                                    placeholder="Enter title"
                                    value={noteTitle}
                                    onChangeText={setNoteTitle}
                                />
                                <Text>Content</Text>
                                <TextInput
                                    className='border border-gray-300 rounded-lg p-2 mb-4'
                                    placeholder="Write your note here"
                                    value={noteContent}
                                    onChangeText={setNoteContent}
                                    multiline
                                />
                                <TouchableOpacity
                                    className='bg-blue-300 rounded-xl'
                                    onPress={() => {
                                        addNote(noteTitle, noteContent);
                                    }}
                                >
                                    <Text className='text-blue-700 font-semibold px-4 py-2 text-center'>Add Note</Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    </View>
                </Modal>
            </SafeAreaView>
        </SafeAreaProvider>
    )
}

export default MyNotes