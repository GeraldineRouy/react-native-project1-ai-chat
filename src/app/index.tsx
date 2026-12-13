import {StyleSheet, FlatList, KeyboardAvoidingView} from "react-native";
import type {Message} from "@/types/message";
import MessageBubble from "@/components/MessageBubble";
import ChatInput from "@/components/ChatInput";
import {SafeAreaView} from "react-native-safe-area-context";
import { useHeaderHeight } from "expo-router/react-navigation";
import {useRef, useState} from "react";
import {getAiReply} from "@/services/ai";
import {createId} from "@/utils/createId";
import TypingIndicator from "@/components/TypingIndicator";
import ErrorBanner from "@/components/ErrorBanner";

export default function Index() {

    const headerHeight = useHeaderHeight();
    const [messages, setMessages] = useState<Message[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [errorMessage, setErrorMessage] = useState<string | null>(null);
    const listRef = useRef<FlatList<Message>>(null);

    const scrollToLastMessage = () => {
        listRef.current?.scrollToEnd({animated: true});
    };

    const requestReply = async (history: Message[]) => {
        setIsLoading(true);
        setErrorMessage(null);
        try {
            const reply = await getAiReply(history);
            const modelMessage: Message = {
                id: createId(),
                content: reply,
                role: "model",
            };
            setMessages((previousMessages) => [...previousMessages, modelMessage]);
        } catch (error) {
            setErrorMessage(error instanceof Error ? error.message : "Something went wrong.");
        } finally {
            setIsLoading(false);
        }
    };

    const handleSend = (text: string) => {
        const userMessage: Message = {
            id: createId(),
            content: text,
            role: "user",
        };
        const updatedMessages = [...messages, userMessage];
        setMessages(updatedMessages);
        requestReply(updatedMessages);
    };

    const handleRetry = () => {
        requestReply(messages);
    };

    return (
        <SafeAreaView
            style={styles.container}
            edges={["bottom"]}
        >
            <KeyboardAvoidingView keyboardVerticalOffset={headerHeight} behavior="padding" style={styles.keyboardView}>
                <FlatList
                    ref={listRef}
                    data={messages}
                    renderItem={({item}) => <MessageBubble message={item}/>}
                    keyExtractor={item => item.id}
                    onContentSizeChange={scrollToLastMessage}
                    onLayout={scrollToLastMessage}>
                </FlatList>
                {isLoading && <TypingIndicator />}
                {errorMessage && <ErrorBanner message={errorMessage} onRetry={handleRetry} />}
                <ChatInput onSend={handleSend} isDisabled={isLoading}></ChatInput>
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
