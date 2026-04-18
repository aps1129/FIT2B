import { Platform, TextStyle } from 'react-native';

// Font families — bundle these or use system fallbacks during dev
const display = Platform.select({
  ios: 'PlusJakartaSans-Bold',
  android: 'PlusJakartaSans-Bold',
  default: 'System',
});
const displaySemi = Platform.select({
  ios: 'PlusJakartaSans-SemiBold',
  android: 'PlusJakartaSans-SemiBold',
  default: 'System',
});
const body = Platform.select({
  ios: 'DMSans-Regular',
  android: 'DMSans-Regular',
  default: 'System',
});
const bodyMedium = Platform.select({
  ios: 'DMSans-Medium',
  android: 'DMSans-Medium',
  default: 'System',
});
const bodyBold = Platform.select({
  ios: 'DMSans-Bold',
  android: 'DMSans-Bold',
  default: 'System',
});
const mono = Platform.select({
  ios: 'JetBrainsMono-Regular',
  android: 'JetBrainsMono-Regular',
  default: 'Courier',
});
const monoBold = Platform.select({
  ios: 'JetBrainsMono-Bold',
  android: 'JetBrainsMono-Bold',
  default: 'Courier',
});

export const fonts = { display, displaySemi, body, bodyMedium, bodyBold, mono, monoBold };

export const typography = {
  // Massive hero numbers (calorie display)
  hero: {
    fontFamily: monoBold,
    fontSize: 56,
    lineHeight: 60,
    letterSpacing: -2,
  } as TextStyle,

  // Large stat numbers
  statXL: {
    fontFamily: monoBold,
    fontSize: 40,
    lineHeight: 44,
    letterSpacing: -1.5,
  } as TextStyle,

  statL: {
    fontFamily: monoBold,
    fontSize: 28,
    lineHeight: 32,
    letterSpacing: -1,
  } as TextStyle,

  statM: {
    fontFamily: mono,
    fontSize: 20,
    lineHeight: 24,
    letterSpacing: -0.5,
  } as TextStyle,

  statS: {
    fontFamily: mono,
    fontSize: 14,
    lineHeight: 18,
    letterSpacing: 0,
  } as TextStyle,

  // Section / screen headings
  h1: {
    fontFamily: display,
    fontSize: 32,
    lineHeight: 38,
    letterSpacing: -1,
  } as TextStyle,

  h2: {
    fontFamily: display,
    fontSize: 24,
    lineHeight: 30,
    letterSpacing: -0.5,
  } as TextStyle,

  h3: {
    fontFamily: display,
    fontSize: 18,
    lineHeight: 24,
    letterSpacing: -0.3,
  } as TextStyle,

  // Body text
  bodyL: {
    fontFamily: body,
    fontSize: 16,
    lineHeight: 24,
  } as TextStyle,

  bodyM: {
    fontFamily: body,
    fontSize: 14,
    lineHeight: 20,
  } as TextStyle,

  bodyS: {
    fontFamily: body,
    fontSize: 12,
    lineHeight: 16,
  } as TextStyle,

  // Bold body
  bodyLBold: {
    fontFamily: bodyBold,
    fontSize: 16,
    lineHeight: 24,
  } as TextStyle,

  bodyMBold: {
    fontFamily: bodyBold,
    fontSize: 14,
    lineHeight: 20,
  } as TextStyle,

  // Labels (uppercase, tight tracking)
  label: {
    fontFamily: bodyMedium,
    fontSize: 11,
    lineHeight: 14,
    letterSpacing: 1.2,
    textTransform: 'uppercase',
  } as TextStyle,

  labelM: {
    fontFamily: bodyMedium,
    fontSize: 13,
    lineHeight: 16,
    letterSpacing: 0.6,
    textTransform: 'uppercase',
  } as TextStyle,

  // Button text
  button: {
    fontFamily: bodyBold,
    fontSize: 15,
    lineHeight: 20,
    letterSpacing: 0.3,
  } as TextStyle,

  buttonS: {
    fontFamily: bodyBold,
    fontSize: 13,
    lineHeight: 16,
    letterSpacing: 0.3,
  } as TextStyle,

  // Tab bar
  tab: {
    fontFamily: bodyMedium,
    fontSize: 10,
    lineHeight: 12,
    letterSpacing: 0.4,
  } as TextStyle,
};
