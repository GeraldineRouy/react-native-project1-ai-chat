import {Text, View, StyleSheet} from 'react-native';
import type {Message} from "@/types/message";

type MessageBubbleProps = {
    message: Message;
};

export default function MessageBubble({message}: MessageBubbleProps) {
    return (
        <View
            style={[styles.bubble, message.role === "user" ? styles.userBubble : styles.modelBubble]}
        >
            <Text style={styles.text}>{message.content}</Text>
        </View>
    )
}

const styles = StyleSheet.create({
        bubble: {
            padding: 10,
            borderRadius: 15,
            borderWidth: 1,
            margin: 10,
            maxWidth: '75%',
        },
        userBubble: {
            alignSelf: 'flex-end',
            backgroundColor: '#f5e6e8',
            borderColor: '#480ca8',
        },
        modelBubble: {
            alignSelf: 'flex-start',
            backgroundColor: '#d5c6e0',
            borderColor: '#7209b7',
        },
        text: {
            color: '#302f4d',
        }
    }
)
