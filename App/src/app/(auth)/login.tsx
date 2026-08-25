import { router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { AppButton } from '@/components/AppButton';
import { colors, font, spacing } from '@/themes';

export default function LoginScreen() {
    return (
        <View style={styles.container}>
            <Text style={styles.logo}>Memora</Text>
            <Text style={styles.title}>Entrar</Text>
            <Text style={styles.body}>Login com e-mail ou telefone chega na Fase 1.</Text>
            <AppButton title="Entrar" onPress={() => {}} style={styles.button} />
            <AppButton
                title="Criar conta"
                variant="secondary"
                onPress={() => router.push('/cadastro')}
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
    logo: {
        fontSize: font.hero,
        fontWeight: '800',
        color: colors.primary,
        textAlign: 'center',
    },
    title: {
        fontSize: font.title,
        color: colors.text,
        textAlign: 'center',
        marginTop: spacing.lg,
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
