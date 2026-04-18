import React from 'react';
import {
  TouchableOpacity, Text, StyleSheet, ViewStyle, TextStyle, ActivityIndicator, View,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { colors, palette } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { radius } from '../../theme/spacing';

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'outline';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps {
  label: string;
  onPress: () => void;
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  disabled?: boolean;
  icon?: React.ReactNode;
  style?: ViewStyle;
  labelStyle?: TextStyle;
  fullWidth?: boolean;
}

export function Button({
  label, onPress, variant = 'primary', size = 'md',
  loading, disabled, icon, style, labelStyle, fullWidth,
}: ButtonProps) {
  const sizeStyle = SIZE_STYLES[size];
  const textStyle = SIZE_TEXT[size];

  const isDisabled = disabled || loading;

  if (variant === 'primary') {
    return (
      <TouchableOpacity
        activeOpacity={0.8}
        onPress={onPress}
        disabled={isDisabled}
        style={[fullWidth && { width: '100%' }, style]}
      >
        <LinearGradient
          colors={isDisabled ? ['#2A2A3A', '#222230'] : [palette.emerald, '#22C55E']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[styles.base, sizeStyle, styles.primary]}
        >
          {loading ? (
            <ActivityIndicator color={colors.bg} size="small" />
          ) : (
            <>
              {icon && <View style={styles.iconWrap}>{icon}</View>}
              <Text style={[typography.button, styles.primaryText, textStyle, labelStyle]}>
                {label}
              </Text>
            </>
          )}
        </LinearGradient>
      </TouchableOpacity>
    );
  }

  const variantStyle = {
    secondary: styles.secondary,
    ghost: styles.ghost,
    danger: styles.danger,
    outline: styles.outline,
  }[variant];

  const variantTextStyle = {
    secondary: styles.secondaryText,
    ghost: styles.ghostText,
    danger: styles.dangerText,
    outline: styles.outlineText,
  }[variant];

  return (
    <TouchableOpacity
      activeOpacity={0.75}
      onPress={onPress}
      disabled={isDisabled}
      style={[
        styles.base,
        sizeStyle,
        variantStyle,
        isDisabled && styles.disabled,
        fullWidth && { width: '100%' },
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={colors.text} size="small" />
      ) : (
        <>
          {icon && <View style={styles.iconWrap}>{icon}</View>}
          <Text style={[typography.button, variantTextStyle, textStyle, labelStyle]}>
            {label}
          </Text>
        </>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.md,
  },
  primary: {
    borderRadius: radius.md,
  },
  primaryText: { color: '#06060A' },
  secondary: { backgroundColor: colors.cardElevated, borderWidth: 1, borderColor: colors.border },
  secondaryText: { color: colors.text },
  ghost: { backgroundColor: 'transparent' },
  ghostText: { color: colors.textSecondary },
  danger: { backgroundColor: 'rgba(248,113,113,0.12)', borderWidth: 1, borderColor: 'rgba(248,113,113,0.25)' },
  dangerText: { color: colors.error },
  outline: { backgroundColor: 'transparent', borderWidth: 1, borderColor: colors.borderUp },
  outlineText: { color: colors.text },
  disabled: { opacity: 0.4 },
  iconWrap: { marginRight: 8 },
});

const SIZE_STYLES = {
  sm: { paddingVertical: 8,  paddingHorizontal: 16 },
  md: { paddingVertical: 14, paddingHorizontal: 24 },
  lg: { paddingVertical: 18, paddingHorizontal: 32 },
};

const SIZE_TEXT = {
  sm: { fontSize: 13 } as TextStyle,
  md: {},
  lg: { fontSize: 16 } as TextStyle,
};
