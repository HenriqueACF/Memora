import { StyleSheet, Text, View } from 'react-native';

import { colors, font, spacing } from '@/themes';

export default function PainelScreen() {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Painel</Text>
            <Text style={styles.body}>Resumo dos idosos vinculados chega na Fase 3.</Text>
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
