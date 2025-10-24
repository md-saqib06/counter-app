import { useState } from 'react';
import { ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

type todosType = {
    id: number;
    text: string;
    completed: false | boolean;
}

const todoList = () => {
    const [todos, setTodos] = useState<Array<todosType>>([]);
    const [newTodoText, setNewTodoText] = useState<string>("");

    const addTodo = (text: string) => {
        if (text.trim() === "") return;
        const newTodo: todosType = {
            id: todos.length + 1,
            text: text,
            completed: false
        };
        setTodos([...todos, newTodo]);
        setNewTodoText("");
    }

    const markTodoAsDone = (id: number) => {
        const updatedTodos = todos.map((todo) => {
            if (todo.id === id) {
                return { ...todo, completed: true };
            }
            return todo;
        });
        setTodos(updatedTodos);
    }

    const deleteTodo = (id: number) => {
        const updatedTodos = todos.filter((todo) => todo.id !== id);
        setTodos(updatedTodos);
    }

    return (
        <SafeAreaProvider>
            <SafeAreaView>
                <View className='mt-4 p-2'>
                    <Text className='text-4xl text-dark-200 font-bold'>Todo List Screen</Text>
                    {/* Input/Add todo */}
                    <View className='flex-row w-full gap-2 items-center justify-center'>
                        <TextInput
                            className="border-2 border-gray-300 rounded-lg p-2 my-4 w-full flex-1"
                            placeholder="Add a new todo"
                            value={newTodoText}
                            onChangeText={setNewTodoText}
                        />
                        <TouchableOpacity className='bg-blue-300 rounded-lg px-4 py-1' onPress={() => addTodo(newTodoText)}>
                            <Text className='text-blue-700 text-2xl font-bold'>
                                +
                            </Text>
                        </TouchableOpacity>
                    </View>

                    <ScrollView>
                        {/* Remaining Todo List */}
                        <View className='bg-gray-300 rounded-xl px-4 py-2 mt-4'>
                            <Text className='text-2xl text-secondary font-bold'>Remaining Todos</Text>
                            <View className='border-b mb-2' />
                            <View className='gap-2'>
                                {todos.map((todo) => (
                                    todo.completed === false && (
                                        <View
                                            key={todo.id}
                                            className='flex-row items-center justify-between bg-gray-200 rounded-lg'
                                        >
                                            <Text className='px-2 text-gray-700 font-semibold'>
                                                {todo.text}
                                            </Text>

                                            <TouchableOpacity className='bg-green-300 rounded-lg px-4 py-1' onPress={() => markTodoAsDone(todo.id)}>
                                                <Text className='text-green-700 text-xl font-bold'>
                                                    ✓
                                                </Text>
                                            </TouchableOpacity>
                                        </View>
                                    )
                                ))}
                                {todos.length === 0 && (<View className='items-center justify-center mt-4'>
                                    <Text className='text-gray-500 font-semibold'>No todos available. Add a new todo!</Text>
                                </View>
                                )}
                            </View>
                        </View>

                        {/* Completed Todo List */}
                        <View className='bg-gray-300 rounded-xl px-4 py-2 mt-4'>
                            <Text className='text-2xl text-secondary font-bold'>Completed Todos</Text>
                            <View className='border-b mb-2' />
                            <View className='gap-2'>
                                {todos.map((todo) => (
                                    todo.completed === true && (
                                        <View
                                            key={todo.id}
                                            className='flex-row items-center justify-between bg-gray-200 rounded-lg'
                                        >
                                            <Text className='px-2 text-gray-500 font-semibold line-through'>
                                                {todo.text}
                                            </Text>
                                            <TouchableOpacity className='bg-red-300 rounded-lg px-4 py-1' onPress={() => deleteTodo(todo.id)}>
                                                <Text className='text-red-700 text-2xl font-bold'>
                                                    ✗
                                                </Text>
                                            </TouchableOpacity>
                                        </View>
                                    )
                                ))}
                                {todos.length === 0 && (<View className='items-center justify-center mt-4'>
                                    <Text className='text-gray-500 font-semibold'>No completed todos.</Text>
                                </View>
                                )}
                            </View>
                        </View>
                    </ScrollView >
                </View >
            </SafeAreaView>
        </SafeAreaProvider>
    )
}

export default todoList