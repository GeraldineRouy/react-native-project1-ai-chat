import {ActivityIndicator, StyleSheet, Text, View} from "react-native";

export default function TypingIndicator() {
    return (
        <View style={styles.container}>
            <ActivityIndicator size="small" color="#7209b7" />
            <Text style={styles.text}>The assistant is typing…</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        marginHorizontal: 20,
        marginVertical: 5,
    },
    text: {
        marginLeft: 8,
        color: '#302f4d',
        fontStyle: 'italic',
    },
});
