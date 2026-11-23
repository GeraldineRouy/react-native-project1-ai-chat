import {View, StyleSheet, FlatList} from "react-native";
import type { Message } from "@/types/message";
import MessageBubble from "@/components/MessageBubble";

const fakeMessages: Message[] = [
  {
    id: "1",
    content: "Hello world!",
    role: "user"
  },
  {
    id: "2",
    content: "Hey! How you doin'?",
    role: "model"
  },
  {
    id: "3",
    content: "I'm doing great :D",
    role: "user"
  }
]

export default function Index() {
  return (
    <View style={styles.container}>
      <FlatList
      data={fakeMessages}
      renderItem={({item}) => <MessageBubble message={item}/>}
      keyExtractor={item => item.id}>
      </FlatList>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
