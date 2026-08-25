import { router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { AppButton } from '@/components/AppButton';
import { colors, font, spacing } from '@/themes';

export default function CadastroScreen() {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Criar conta</Text>
            <Text style={styles.body}>
                Escolha o perfil: Idoso ou Cuidador. Formulário completo na Fase 1.
            </Text>
            <AppButton
                title="Voltar"
                variant="secondary"
                onPress={() => router.back()}
                style={styles.button}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.bg,
        padding: spacing.xl,
        justifyContent: 'center',
    },
    title: {
        fontSize: font.title,
        color: colors.text,
        textAlign: 'center',
    },
    body: {
        fontSize: font.body,
        color: colors.textMuted,
        textAlign: 'center',
        marginTop: spacing.sm,
    },
    button: {
        marginTop: spacing.lg,
    },
});
