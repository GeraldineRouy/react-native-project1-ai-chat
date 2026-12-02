import {useState} from "react";
import {View, TextInput, Button, StyleSheet} from "react-native";

type ChatInputProps = {
  onSend: (message: string) => void;
};

export default function ChatInput({ onSend }: ChatInputProps) {
    const [text, setText] = useState("");
    return (
        <View style={styles.container}>
            <TextInput value={text} onChangeText={setText} style={styles.textInput} />
            <Button title="Send" onPress={() => {}} />
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        marginHorizontal: 20,
    },
    textInput: {
        borderWidth: 1,
        borderColor: 'black',
        borderRadius: 5,
        padding: 5,
        margin: 10,
        flex: 1,
    }
})
