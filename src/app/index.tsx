import {StyleSheet, FlatList, KeyboardAvoidingView} from "react-native";
import type {Message} from "@/types/message";
import MessageBubble from "@/components/MessageBubble";
import ChatInput from "@/components/ChatInput";
import {SafeAreaView} from "react-native-safe-area-context";
import { useHeaderHeight } from "expo-router/react-navigation";
import {useState} from "react";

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

    const headerHeight = useHeaderHeight();
    const [messages, setMessages] = useState<Message[]>(fakeMessages);

    const handleSend = (text: string) => {
        const newMessage: Message = {
            id: Date.now().toString(),
            content: text,
            role: "user",
        }
        setMessages([...messages, newMessage]);
    }

    return (
        <SafeAreaView
            style={styles.container}
            edges={["bottom"]}
        >
            <KeyboardAvoidingView keyboardVerticalOffset={headerHeight} behavior="padding" style={styles.keyboardView}>
                <FlatList
                    data={messages}
                    renderItem={({item}) => <MessageBubble message={item}/>}
                    keyExtractor={item => item.id}>
                </FlatList>
                <ChatInput onSend={handleSend}></ChatInput>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    keyboardView: {
        flex: 1,
    },
    container: {
        flex: 1,
        backgroundColor: '#d8e1e9',
    },
});
