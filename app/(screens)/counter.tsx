import React, { useState } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

const Counter = () => {
    const [count, setCount] = useState<number>(0);

    const changeCount = (change: number) => {
        setCount(count + change);
    }

    return (
        <View
            className="flex-1 mt-12 justify-start items-center gap-8"
        >
            <Text className="text-4xl text-dark-200 font-bold">
                Current Count:
                <Text className={`${count == 0 ? 'text-gray-500' : count > 0 ? 'text-green-500' : 'text-red-500'}`}>
                    {count}
                </Text>
            </Text>

            <View className="flex-row gap-24">
                <TouchableOpacity className="bg-green-300 rounded-lg px-4 py-2">
                    <Text className="text-green-700 font-bold" onPress={() => changeCount(1)}>+ Increase</Text>
                </TouchableOpacity>
                <TouchableOpacity className="bg-red-300 rounded-lg px-4 py-2">
                    <Text className="text-red-700 font-bold" onPress={() => changeCount(-1)}>- Decrease</Text>
                </TouchableOpacity>
            </View>
            <TouchableOpacity className="bg-gray-300 rounded-lg px-4 py-2">
                <Text className="text-gray-700 font-bold" onPress={() => changeCount(-count)}>Reset</Text>
            </TouchableOpacity>

        </View>
    );
}

export default Counter