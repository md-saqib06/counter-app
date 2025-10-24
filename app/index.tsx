import { Href, Link } from "expo-router";
import { Text, View } from "react-native";

export const NavigationButton = ({ href, label }: { href: Href, label: string }) => {
  return (
    <Link href={href} className="bg-blue-300 rounded-lg px-4 py-2 text-blue-700 text-2xl font-bold">
      <Text>
        {label}
      </Text>
    </Link>
  )
}

export default function Index() {

  return (
    <View
      className="flex-1 mt-12 justify-start items-center gap-8"
    >
      <Text className="text-4xl text-primary font-bold">
        Available Features
      </Text>
      <NavigationButton href="/counter" label="Counter ->" />
      <NavigationButton href="/todoList" label="Todo List ->" />
      <NavigationButton href="/myNotes" label="Notes ->" />
    </View>
  );
}