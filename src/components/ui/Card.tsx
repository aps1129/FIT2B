import React from 'react';
import { View, ViewStyle, StyleSheet, TouchableOpacity } from 'react-native';
import { colors } from '../../theme/colors';
import { radius, shadow } from '../../theme/spacing';

interface CardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  onPress?: () => void;
  variant?: 'default' | 'elevated' | 'top' | 'ghost';
  noPadding?: boolean;
}

export function Card({ children, style, onPress, variant = 'default', noPadding }: CardProps) {
  const cardStyle = [
    styles.base,
    variant === 'elevated' && styles.elevated,
    variant === 'top' && styles.top,
    variant === 'ghost' && styles.ghost,
    noPadding && styles.noPadding,
    style,
  ];

  if (onPress) {
    return (
      <TouchableOpacity activeOpacity={0.75} onPress={onPress} style={cardStyle}>
        {children}
      </TouchableOpacity>
    );
  }

  return <View style={cardStyle}>{children}</View>;
}

const styles = StyleSheet.create({
  base: {
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    padding: 16,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadow.card,
  },
  elevated: {
    backgroundColor: colors.cardElevated,
    borderColor: colors.borderUp,
  },
  top: {
    backgroundColor: colors.cardTop,
    borderColor: colors.borderUp,
  },
  ghost: {
    backgroundColor: 'transparent',
    borderColor: colors.border,
    shadowOpacity: 0,
    elevation: 0,
  },
  noPadding: {
    padding: 0,
  },
});
