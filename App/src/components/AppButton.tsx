import { Pressable, StyleSheet, Text, type ViewStyle } from 'react-native';

import { colors, font, radius, spacing, touchTarget } from '@/themes';

type Variant = 'primary' | 'secondary' | 'danger';

interface AppButtonProps {
    title: string;
    onPress: () => void;
    variant?: Variant;
    disabled?: boolean;
    style?: ViewStyle;
}

const variantStyles: Record<Variant, { background: string; color: string }> = {
    primary: { background: colors.primary, color: colors.white },
    secondary: { background: colors.secondary, color: colors.white },
    danger: { background: colors.danger, color: colors.white },
};

export function AppButton({ title, onPress, variant = 'primary', disabled, style }: AppButtonProps) {
    const { background, color } = variantStyles[variant];
    return (
        <Pressable
            accessibilityRole="button"
            accessibilityLabel={title}
            disabled={disabled}
            onPress={onPress}
            style={({ pressed }) => [
                styles.base,
                { backgroundColor: background, opacity: disabled ? 0.5 : pressed ? 0.8 : 1 },
                style,
            ]}
        >
            <Text style={[styles.label, { color }]}>{title}</Text>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    base: {
        minHeight: touchTarget,
        minWidth: touchTarget,
        borderRadius: radius.md,
        paddingVertical: spacing.md,
        paddingHorizontal: spacing.lg,
        alignItems: 'center',
        justifyContent: 'center',
    },
    label: {
        fontSize: font.body,
        fontWeight: '700',
    },
});
