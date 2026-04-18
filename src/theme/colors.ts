export const palette = {
  // Base
  void:    '#030306',
  ink:     '#06060A',
  inkLight:'#0A0A10',
  surface: '#0E0E16',
  card:    '#12121C',
  cardUp:  '#181824',
  cardTop: '#1E1E2E',

  // Text
  snow:    '#EEEEF5',
  silver:  '#A0A0B8',
  mist:    '#5C5C78',
  ghost:   '#2E2E42',

  // Borders & dividers
  line:    'rgba(255,255,255,0.055)',
  lineUp:  'rgba(255,255,255,0.10)',

  // Semantic accents
  emerald:  '#4ADE80',
  emeraldDim:'rgba(74,222,128,0.10)',
  emeraldGlow:'rgba(74,222,128,0.18)',
  ruby:     '#F87171',
  rubyDim:  'rgba(248,113,113,0.10)',
  amber:    '#FACC15',
  amberDim: 'rgba(250,204,21,0.10)',
  violet:   '#A78BFA',
  violetDim:'rgba(167,139,250,0.10)',
  sky:      '#38BDF8',
  skyDim:   'rgba(56,189,248,0.10)',
  coral:    '#FB923C',
  rose:     '#F472B6',

  // Gradients (start → end)
  gradGreen: ['#4ADE80', '#22C55E'] as const,
  gradRed:   ['#F87171', '#EF4444'] as const,
  gradYellow:['#FACC15', '#EAB308'] as const,
  gradPurple:['#A78BFA', '#8B5CF6'] as const,
  gradBlue:  ['#38BDF8', '#0EA5E9'] as const,
  gradCard:  ['#181824', '#12121C'] as const,
  gradDark:  ['#12121C', '#0A0A10'] as const,
};

export const colors = {
  bg:              palette.ink,
  bgDeep:          palette.void,
  surface:         palette.surface,
  card:            palette.card,
  cardElevated:    palette.cardUp,
  cardTop:         palette.cardTop,

  text:            palette.snow,
  textSecondary:   palette.silver,
  textMuted:       palette.mist,
  textGhost:       palette.ghost,

  border:          palette.line,
  borderUp:        palette.lineUp,

  // Nutrient colors
  calories:        palette.emerald,
  caloriesGlow:    palette.emeraldGlow,
  caloriesDim:     palette.emeraldDim,
  protein:         palette.ruby,
  proteinDim:      palette.rubyDim,
  carbs:           palette.amber,
  carbsDim:        palette.amberDim,
  fat:             palette.violet,
  fatDim:          palette.violetDim,
  fiber:           palette.sky,
  water:           palette.sky,

  accent:          palette.emerald,
  accentGlow:      palette.emeraldGlow,
  success:         palette.emerald,
  warning:         palette.amber,
  error:           palette.ruby,
  info:            palette.sky,

  // Workout muscle groups
  chest:      palette.ruby,
  back:       palette.sky,
  shoulders:  palette.amber,
  arms:       palette.violet,
  legs:       palette.emerald,
  core:       palette.coral,
  cardio:     palette.rose,
};

export type ColorKey = keyof typeof colors;
