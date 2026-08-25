import { StyleSheet, Text, View } from 'react-native';

import { colors, font, spacing } from '@/themes';

export default function HojeScreen() {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Hoje</Text>
            <Text style={styles.body}>Lista de medicamentos do dia chega na Fase 2.</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.bg,
        padding: spacing.lg,
        justifyContent: 'center',
    },
    title: {
        fontSize: font.title,
        color: colors.text,
    },
    body: {
        fontSize: font.body,
        color: colors.textMuted,
        marginTop: spacing.sm,
    },
});
