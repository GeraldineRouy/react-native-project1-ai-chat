import {StyleSheet, FlatList, KeyboardAvoidingView} from "react-native";
import type {Message} from "@/types/message";
import MessageBubble from "@/components/MessageBubble";
import ChatInput from "@/components/ChatInput";
import {SafeAreaView} from "react-native-safe-area-context";
import { useHeaderHeight } from "expo-router/react-navigation";
import {useState} from "react";
import {getAiReply} from "@/services/ai";
import {createId} from "@/utils/createId";

export default function Index() {

    const headerHeight = useHeaderHeight();
    const [messages, setMessages] = useState<Message[]>([]);

    const handleSend = async (text: string) => {
        const userMessage: Message = {
            id: createId(),
            content: text,
            role: "user",
        };
        const updatedMessages = [...messages, userMessage];
        setMessages(updatedMessages);

        const reply = await getAiReply(updatedMessages);

        const modelMessage: Message = {
            id: createId(),
            content: reply,
            role: "model",
        };
        setMessages((previousMessages) => [...previousMessages, modelMessage]);
    };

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
