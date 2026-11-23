import {StyleSheet, FlatList} from "react-native";
import type { Message } from "@/types/message";
import MessageBubble from "@/components/MessageBubble";
import ChatInput from "@/components/ChatInput";
import { SafeAreaView } from "react-native-safe-area-context";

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
    <SafeAreaView
        style={styles.container}
        edges={["bottom"]}
    >
      <FlatList
      data={fakeMessages}
      renderItem={({item}) => <MessageBubble message={item}/>}
      keyExtractor={item => item.id}>
      </FlatList>
      <ChatInput onSend={(text) => console.log(text)}></ChatInput>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#d8e1e9',
  },
});
