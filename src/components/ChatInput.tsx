import {Text, View} from "react-native";

type ChatInputProps = {
  onSend: (message: string) => void;
};

export default function ChatInput({ onSend }: ChatInputProps) {
    return (
        <View>
            <Text>ChatInput here!</Text>
        </View>
    )
}
