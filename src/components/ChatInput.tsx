import {useState} from "react";
import {View, TextInput} from "react-native";

type ChatInputProps = {
  onSend: (message: string) => void;
};

export default function ChatInput({ onSend }: ChatInputProps) {
    const [text, setText] = useState("");
    return (
        <View style={styles.textInput}>
            <TextInput value={text} onChangeText={setText} />
        </View>
    )
}

const styles = {
    textInput: {
        borderWidth: 1,
        borderColor: "black",
        borderRadius: 5,
        padding: 5,
        margin: 10,
    }
}
