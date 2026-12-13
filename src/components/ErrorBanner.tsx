import {Button, StyleSheet, Text, View} from "react-native";

type ErrorBannerProps = {
    message: string;
    onRetry: () => void;
};

export default function ErrorBanner({message, onRetry}: ErrorBannerProps) {
    return (
        <View style={styles.container}>
            <Text style={styles.text}>{message}</Text>
            <Button title="Retry" onPress={onRetry} color="#b00020" />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        marginHorizontal: 20,
        marginVertical: 5,
        padding: 10,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: '#b00020',
        backgroundColor: '#fdecee',
    },
    text: {
        flex: 1,
        marginRight: 10,
        color: '#b00020',
    },
});
