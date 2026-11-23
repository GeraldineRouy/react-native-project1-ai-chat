import {Text, View} from 'react-native';
import type {Message} from "@/types/message";

type MessageBubbleProps = {
  message: Message;
};

export default function MessageBubble ({ message }: MessageBubbleProps) {
    return (
        <View>
            <Text>{message.content}</Text>
        </View>
    )
}