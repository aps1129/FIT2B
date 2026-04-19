// Seed food database. Values are commonly-cited per-serving macros for the
// listed portion size, rounded to one decimal. Not a substitute for a full
// IFCT / USDA dataset — when the app graduates to a real backend, this list
// becomes the fallback for offline mode.
//
// Columns: id, name, hindi, cal, protein(g), carbs(g), fat(g), fiber(g), serving, category.

import type { Food } from './storage'

export const FOODS: Food[] = [
  // ── Breads / rotis ────────────────────────────────────────────────
  { id: 1,   name: 'Roti',                hindi: 'रोटी',           cal:  70, protein: 2.5, carbs: 14, fat: 0.5, fiber: 1.2, serving: '1 roti (30g)',      category: 'Bread' },
  { id: 2,   name: 'Phulka',              hindi: 'फुलका',          cal:  55, protein: 2.2, carbs: 11, fat: 0.3, fiber: 1.0, serving: '1 phulka (25g)',    category: 'Bread' },
  { id: 3,   name: 'Plain Paratha',       hindi: 'पराठा',          cal: 150, protein: 3.5, carbs: 22, fat: 5.5, fiber: 1.2, serving: '1 paratha (70g)',   category: 'Bread' },
  { id: 4,   name: 'Aloo Paratha',        hindi: 'आलू पराठा',      cal: 200, protein: 4.5, carbs: 30, fat: 7.5, fiber: 2.0, serving: '1 paratha (80g)',   category: 'Bread' },
  { id: 5,   name: 'Gobi Paratha',        hindi: 'गोभी पराठा',     cal: 180, protein: 4.0, carbs: 26, fat: 6.5, fiber: 2.5, serving: '1 paratha (80g)',   category: 'Bread' },
  { id: 6,   name: 'Paneer Paratha',      hindi: 'पनीर पराठा',     cal: 230, protein: 8.5, carbs: 25, fat:10.0, fiber: 1.5, serving: '1 paratha (90g)',   category: 'Bread' },
  { id: 7,   name: 'Naan',                hindi: 'नान',            cal: 260, protein: 7.0, carbs: 45, fat: 5.0, fiber: 1.5, serving: '1 piece (90g)',     category: 'Bread' },
  { id: 8,   name: 'Butter Naan',         hindi: 'बटर नान',        cal: 310, protein: 7.5, carbs: 45, fat: 9.0, fiber: 1.5, serving: '1 piece (95g)',     category: 'Bread' },
  { id: 9,   name: 'Bhatura',             hindi: 'भटूरा',          cal: 330, protein: 6.0, carbs: 40, fat:16.0, fiber: 1.5, serving: '1 piece (90g)',     category: 'Bread' },
  { id: 10,  name: 'Puri',                hindi: 'पूरी',           cal: 100, protein: 2.0, carbs: 12, fat: 5.0, fiber: 0.6, serving: '1 piece (25g)',     category: 'Bread' },
  { id: 11,  name: 'Bajra Roti',          hindi: 'बाजरा रोटी',     cal:  95, protein: 3.0, carbs: 17, fat: 1.5, fiber: 2.5, serving: '1 roti (40g)',      category: 'Bread' },
  { id: 12,  name: 'Jowar Roti',          hindi: 'ज्वार रोटी',     cal:  90, protein: 2.8, carbs: 18, fat: 1.0, fiber: 2.0, serving: '1 roti (40g)',      category: 'Bread' },
  { id: 13,  name: 'Ragi Roti',           hindi: 'रागी रोटी',      cal: 100, protein: 3.0, carbs: 20, fat: 1.2, fiber: 2.5, serving: '1 roti (40g)',      category: 'Bread' },

  // ── Rice ──────────────────────────────────────────────────────────
  { id: 14,  name: 'Steamed Rice',        hindi: 'चावल',           cal: 240, protein: 5.0, carbs: 53, fat: 0.5, fiber: 0.8, serving: '1 cup (180g)',      category: 'Rice' },
  { id: 15,  name: 'Brown Rice',          hindi: 'ब्राउन चावल',    cal: 220, protein: 5.0, carbs: 46, fat: 1.8, fiber: 3.5, serving: '1 cup (180g)',      category: 'Rice' },
  { id: 16,  name: 'Jeera Rice',          hindi: 'जीरा चावल',      cal: 270, protein: 5.0, carbs: 52, fat: 5.0, fiber: 1.0, serving: '1 cup (180g)',      category: 'Rice' },
  { id: 17,  name: 'Veg Biryani',         hindi: 'वेज बिरयानी',    cal: 320, protein: 7.0, carbs: 55, fat: 8.0, fiber: 2.5, serving: '1 plate (250g)',    category: 'Rice' },
  { id: 18,  name: 'Chicken Biryani',     hindi: 'चिकन बिरयानी',   cal: 410, protein: 20.0,carbs: 50, fat:14.0, fiber: 2.0, serving: '1 plate (300g)',    category: 'Rice' },
  { id: 19,  name: 'Khichdi',             hindi: 'खिचड़ी',         cal: 200, protein: 9.0, carbs: 32, fat: 5.0, fiber: 4.0, serving: '1 bowl (200g)',     category: 'Rice' },
  { id: 20,  name: 'Curd Rice',           hindi: 'दही चावल',       cal: 220, protein: 7.0, carbs: 38, fat: 4.5, fiber: 0.8, serving: '1 bowl (200g)',     category: 'Rice' },
  { id: 21,  name: 'Lemon Rice',          hindi: 'नींबू चावल',     cal: 250, protein: 5.0, carbs: 48, fat: 5.5, fiber: 1.2, serving: '1 plate (200g)',    category: 'Rice' },
  { id: 22,  name: 'Pulao',               hindi: 'पुलाव',          cal: 290, protein: 6.0, carbs: 50, fat: 7.0, fiber: 2.0, serving: '1 plate (220g)',    category: 'Rice' },

  // ── Dals / legumes ────────────────────────────────────────────────
  { id: 23,  name: 'Dal Tadka',           hindi: 'दाल तड़का',      cal: 180, protein: 11.0,carbs: 24, fat: 5.0, fiber: 5.0, serving: '1 bowl (200ml)',    category: 'Dal' },
  { id: 24,  name: 'Dal Fry',             hindi: 'दाल फ्राई',      cal: 190, protein: 11.0,carbs: 25, fat: 6.0, fiber: 5.0, serving: '1 bowl (200ml)',    category: 'Dal' },
  { id: 25,  name: 'Dal Makhani',         hindi: 'दाल मखनी',       cal: 240, protein: 12.0,carbs: 26, fat:10.0, fiber: 7.0, serving: '1 bowl (200ml)',    category: 'Dal' },
  { id: 26,  name: 'Rajma',               hindi: 'राजमा',          cal: 195, protein: 13.0,carbs: 28, fat: 4.0, fiber: 8.0, serving: '1 bowl (200ml)',    category: 'Dal' },
  { id: 27,  name: 'Chole',               hindi: 'छोले',           cal: 220, protein: 11.0,carbs: 30, fat: 6.5, fiber: 8.0, serving: '1 bowl (200g)',     category: 'Dal' },
  { id: 28,  name: 'Kala Chana',          hindi: 'काला चना',       cal: 200, protein: 11.0,carbs: 28, fat: 5.0, fiber: 7.0, serving: '1 bowl (200g)',     category: 'Dal' },
  { id: 29,  name: 'Sambar',              hindi: 'सांभर',          cal: 130, protein: 6.0, carbs: 18, fat: 4.0, fiber: 4.0, serving: '1 bowl (200ml)',    category: 'Dal' },
  { id: 30,  name: 'Moong Dal',           hindi: 'मूंग दाल',       cal: 170, protein: 12.0,carbs: 22, fat: 3.5, fiber: 5.0, serving: '1 bowl (200ml)',    category: 'Dal' },

  // ── Paneer / vegetarian mains ─────────────────────────────────────
  { id: 31,  name: 'Palak Paneer',        hindi: 'पालक पनीर',      cal: 280, protein: 16.0,carbs: 12, fat:19.0, fiber: 3.0, serving: '1 bowl (200g)',     category: 'Paneer' },
  { id: 32,  name: 'Paneer Butter Masala',hindi: 'पनीर बटर मसाला', cal: 340, protein: 16.0,carbs: 15, fat:25.0, fiber: 2.0, serving: '1 bowl (200g)',     category: 'Paneer' },
  { id: 33,  name: 'Paneer Tikka',        hindi: 'पनीर टिक्का',    cal: 260, protein: 18.0,carbs:  8, fat:18.0, fiber: 1.0, serving: '6 pieces (150g)',   category: 'Paneer' },
  { id: 34,  name: 'Shahi Paneer',        hindi: 'शाही पनीर',      cal: 360, protein: 15.0,carbs: 14, fat:28.0, fiber: 2.0, serving: '1 bowl (200g)',     category: 'Paneer' },
  { id: 35,  name: 'Kadai Paneer',        hindi: 'कड़ाही पनीर',    cal: 320, protein: 16.0,carbs: 13, fat:23.0, fiber: 2.5, serving: '1 bowl (200g)',     category: 'Paneer' },
  { id: 36,  name: 'Malai Kofta',         hindi: 'मलाई कोफ्ता',    cal: 380, protein: 12.0,carbs: 22, fat:28.0, fiber: 2.5, serving: '1 bowl (200g)',     category: 'Paneer' },

  // ── Sabzi / veg curries ───────────────────────────────────────────
  { id: 37,  name: 'Aloo Gobi',           hindi: 'आलू गोबी',       cal: 160, protein: 4.0, carbs: 22, fat: 7.0, fiber: 4.0, serving: '1 bowl (150g)',     category: 'Sabzi' },
  { id: 38,  name: 'Bhindi Masala',       hindi: 'भिंडी मसाला',    cal: 130, protein: 3.5, carbs: 12, fat: 8.0, fiber: 3.5, serving: '1 bowl (150g)',     category: 'Sabzi' },
  { id: 39,  name: 'Baingan Bharta',      hindi: 'बैंगन भरता',     cal: 150, protein: 3.5, carbs: 14, fat: 9.0, fiber: 4.5, serving: '1 bowl (150g)',     category: 'Sabzi' },
  { id: 40,  name: 'Aloo Matar',          hindi: 'आलू मटर',        cal: 180, protein: 5.0, carbs: 26, fat: 6.5, fiber: 4.0, serving: '1 bowl (150g)',     category: 'Sabzi' },
  { id: 41,  name: 'Mix Veg',             hindi: 'मिक्स वेज',      cal: 160, protein: 4.5, carbs: 18, fat: 8.0, fiber: 4.0, serving: '1 bowl (150g)',     category: 'Sabzi' },
  { id: 42,  name: 'Lauki Sabzi',         hindi: 'लौकी',           cal:  90, protein: 2.0, carbs: 10, fat: 5.0, fiber: 2.5, serving: '1 bowl (150g)',     category: 'Sabzi' },
  { id: 43,  name: 'Karela',              hindi: 'करेला',          cal: 110, protein: 2.5, carbs: 12, fat: 6.0, fiber: 3.5, serving: '1 bowl (150g)',     category: 'Sabzi' },
  { id: 44,  name: 'Jeera Aloo',          hindi: 'जीरा आलू',       cal: 180, protein: 3.0, carbs: 28, fat: 6.5, fiber: 3.0, serving: '1 bowl (150g)',     category: 'Sabzi' },

  // ── Breakfast ─────────────────────────────────────────────────────
  { id: 45,  name: 'Poha',                hindi: 'पोहा',           cal: 180, protein: 3.5, carbs: 35, fat: 4.0, fiber: 1.5, serving: '1 plate (150g)',    category: 'Breakfast' },
  { id: 46,  name: 'Upma',                hindi: 'उपमा',           cal: 200, protein: 5.0, carbs: 32, fat: 6.0, fiber: 2.0, serving: '1 plate (180g)',    category: 'Breakfast' },
  { id: 47,  name: 'Idli',                hindi: 'इडली',           cal:  60, protein: 2.5, carbs: 12, fat: 0.4, fiber: 0.5, serving: '1 piece (50g)',     category: 'Breakfast' },
  { id: 48,  name: 'Masala Dosa',         hindi: 'मसाला डोसा',     cal: 280, protein: 7.0, carbs: 45, fat: 9.0, fiber: 2.0, serving: '1 dosa (150g)',     category: 'Breakfast' },
  { id: 49,  name: 'Plain Dosa',          hindi: 'डोसा',           cal: 170, protein: 4.0, carbs: 30, fat: 4.0, fiber: 1.0, serving: '1 dosa (100g)',     category: 'Breakfast' },
  { id: 50,  name: 'Uttapam',             hindi: 'उत्तपम',         cal: 220, protein: 6.0, carbs: 36, fat: 6.0, fiber: 2.0, serving: '1 piece (150g)',    category: 'Breakfast' },
  { id: 51,  name: 'Medu Vada',           hindi: 'मेदु वड़ा',      cal: 110, protein: 4.0, carbs: 13, fat: 5.0, fiber: 1.5, serving: '1 piece (40g)',     category: 'Breakfast' },
  { id: 52,  name: 'Rava Dosa',           hindi: 'रवा डोसा',       cal: 220, protein: 5.0, carbs: 38, fat: 6.5, fiber: 1.2, serving: '1 dosa (120g)',     category: 'Breakfast' },
  { id: 53,  name: 'Sabudana Khichdi',    hindi: 'साबूदाना खिचड़ी', cal: 240, protein: 3.5, carbs: 44, fat: 6.5, fiber: 1.0, serving: '1 plate (180g)',    category: 'Breakfast' },
  { id: 54,  name: 'Besan Chilla',        hindi: 'बेसन चीला',      cal: 150, protein: 8.0, carbs: 16, fat: 6.0, fiber: 2.5, serving: '1 piece (80g)',     category: 'Breakfast' },
  { id: 55,  name: 'Bread Omelette',      hindi: 'ब्रेड ऑमलेट',    cal: 280, protein: 14.0,carbs: 26, fat:13.0, fiber: 1.0, serving: '1 serving',         category: 'Breakfast' },

  // ── Egg ───────────────────────────────────────────────────────────
  { id: 56,  name: 'Boiled Eggs',         hindi: 'उबले अंडे',      cal: 150, protein: 12.0,carbs:  1, fat:10.0, fiber: 0.0, serving: '2 eggs',            category: 'Egg' },
  { id: 57,  name: 'Egg Bhurji',          hindi: 'अंडा भुर्जी',    cal: 200, protein: 13.0,carbs:  6, fat:14.0, fiber: 1.0, serving: '2 eggs plate',      category: 'Egg' },
  { id: 58,  name: 'Egg Curry',           hindi: 'अंडा करी',       cal: 250, protein: 14.0,carbs:  8, fat:17.0, fiber: 1.5, serving: '1 bowl (200g)',     category: 'Egg' },
  { id: 59,  name: 'Egg Whites',          hindi: 'अंडे का सफेद',   cal:  50, protein: 11.0,carbs:  1, fat: 0.2, fiber: 0.0, serving: '3 whites',          category: 'Egg' },
  { id: 60,  name: 'Veg Omelette',        hindi: 'ऑमलेट',          cal: 180, protein: 12.0,carbs:  3, fat:13.0, fiber: 0.5, serving: '2 eggs',            category: 'Egg' },

  // ── Non-veg ───────────────────────────────────────────────────────
  { id: 61,  name: 'Chicken Curry',       hindi: 'चिकन करी',       cal: 280, protein: 28.0,carbs: 10, fat:15.0, fiber: 2.0, serving: '1 bowl (200g)',     category: 'Non-Veg' },
  { id: 62,  name: 'Butter Chicken',      hindi: 'बटर चिकन',       cal: 420, protein: 28.0,carbs: 12, fat:30.0, fiber: 1.5, serving: '1 bowl (200g)',     category: 'Non-Veg' },
  { id: 63,  name: 'Tandoori Chicken',    hindi: 'तंदूरी चिकन',    cal: 210, protein: 30.0,carbs:  6, fat: 8.0, fiber: 1.0, serving: '2 pieces (150g)',   category: 'Non-Veg' },
  { id: 64,  name: 'Chicken Tikka',       hindi: 'चिकन टिक्का',    cal: 230, protein: 28.0,carbs:  5, fat:11.0, fiber: 0.5, serving: '6 pieces (150g)',   category: 'Non-Veg' },
  { id: 65,  name: 'Grilled Chicken',     hindi: 'ग्रिल्ड चिकन',   cal: 180, protein: 32.0,carbs:  1, fat: 5.0, fiber: 0.0, serving: '100g',              category: 'Non-Veg' },
  { id: 66,  name: 'Fish Curry',          hindi: 'मछली करी',       cal: 230, protein: 24.0,carbs:  8, fat:12.0, fiber: 1.5, serving: '1 bowl (200g)',     category: 'Non-Veg' },
  { id: 67,  name: 'Fish Fry',            hindi: 'मछली फ्राई',     cal: 260, protein: 26.0,carbs:  6, fat:15.0, fiber: 0.5, serving: '1 piece (120g)',    category: 'Non-Veg' },
  { id: 68,  name: 'Mutton Curry',        hindi: 'मटन करी',        cal: 380, protein: 25.0,carbs:  8, fat:28.0, fiber: 1.5, serving: '1 bowl (200g)',     category: 'Non-Veg' },
  { id: 69,  name: 'Keema',               hindi: 'कीमा',           cal: 340, protein: 22.0,carbs:  6, fat:25.0, fiber: 1.0, serving: '1 bowl (200g)',     category: 'Non-Veg' },

  // ── Protein / gym foods ───────────────────────────────────────────
  { id: 70,  name: 'Soya Chunks',         hindi: 'सोया',           cal: 190, protein: 22.0,carbs: 14, fat: 5.0, fiber: 4.0, serving: '1 bowl (150g)',     category: 'Protein' },
  { id: 71,  name: 'Sprouts Salad',       hindi: 'अंकुरित',        cal: 110, protein: 8.0, carbs: 16, fat: 1.0, fiber: 5.0, serving: '1 bowl (150g)',     category: 'Protein' },
  { id: 72,  name: 'Tofu',                hindi: 'टोफू',           cal: 140, protein: 15.0,carbs:  4, fat: 8.0, fiber: 1.0, serving: '100g',              category: 'Protein' },
  { id: 73,  name: 'Whey Protein Shake',  hindi: 'व्हे प्रोटीन',   cal: 130, protein: 24.0,carbs:  4, fat: 2.0, fiber: 0.5, serving: '1 scoop',           category: 'Protein' },
  { id: 74,  name: 'Peanut Butter',       hindi: 'पीनट बटर',       cal: 190, protein: 7.0, carbs:  7, fat:16.0, fiber: 2.0, serving: '2 tbsp (32g)',      category: 'Protein' },
  { id: 75,  name: 'Chickpeas (boiled)',  hindi: 'उबले छोले',      cal: 160, protein: 8.0, carbs: 27, fat: 2.5, fiber: 7.0, serving: '1 cup (150g)',      category: 'Protein' },

  // ── Dairy ─────────────────────────────────────────────────────────
  { id: 76,  name: 'Full Fat Milk',       hindi: 'दूध',            cal: 150, protein: 8.0, carbs: 12, fat: 8.0, fiber: 0.0, serving: '1 glass (250ml)',   category: 'Dairy' },
  { id: 77,  name: 'Toned Milk',          hindi: 'टोंड दूध',       cal: 110, protein: 8.0, carbs: 12, fat: 3.0, fiber: 0.0, serving: '1 glass (250ml)',   category: 'Dairy' },
  { id: 78,  name: 'Curd',                hindi: 'दही',            cal: 100, protein: 5.0, carbs:  8, fat: 4.0, fiber: 0.0, serving: '1 bowl (150g)',     category: 'Dairy' },
  { id: 79,  name: 'Greek Yogurt',        hindi: 'ग्रीक योगर्ट',   cal: 120, protein: 10.0,carbs:  6, fat: 5.0, fiber: 0.0, serving: '1 bowl (150g)',     category: 'Dairy' },
  { id: 80,  name: 'Buttermilk',          hindi: 'छाछ',            cal:  60, protein: 3.0, carbs:  6, fat: 2.0, fiber: 0.0, serving: '1 glass (250ml)',   category: 'Dairy' },
  { id: 81,  name: 'Lassi (sweet)',       hindi: 'लस्सी',          cal: 210, protein: 6.0, carbs: 30, fat: 7.0, fiber: 0.0, serving: '1 glass (250ml)',   category: 'Dairy' },
  { id: 82,  name: 'Paneer (raw)',        hindi: 'पनीर',           cal: 260, protein: 18.0,carbs:  4, fat:20.0, fiber: 0.0, serving: '100g',              category: 'Dairy' },

  // ── Fruit ─────────────────────────────────────────────────────────
  { id: 83,  name: 'Banana',              hindi: 'केला',           cal: 105, protein: 1.3, carbs: 27, fat: 0.4, fiber: 3.1, serving: '1 medium (120g)',   category: 'Fruit' },
  { id: 84,  name: 'Apple',               hindi: 'सेब',            cal:  80, protein: 0.4, carbs: 21, fat: 0.2, fiber: 3.3, serving: '1 medium (150g)',   category: 'Fruit' },
  { id: 85,  name: 'Orange',              hindi: 'संतरा',          cal:  65, protein: 1.2, carbs: 16, fat: 0.2, fiber: 3.0, serving: '1 medium (150g)',   category: 'Fruit' },
  { id: 86,  name: 'Mango',               hindi: 'आम',             cal: 150, protein: 1.5, carbs: 38, fat: 0.6, fiber: 3.5, serving: '1 cup (165g)',      category: 'Fruit' },
  { id: 87,  name: 'Papaya',              hindi: 'पपीता',          cal:  60, protein: 1.0, carbs: 15, fat: 0.3, fiber: 2.5, serving: '1 cup (150g)',      category: 'Fruit' },
  { id: 88,  name: 'Watermelon',          hindi: 'तरबूज',          cal:  45, protein: 0.9, carbs: 11, fat: 0.2, fiber: 0.6, serving: '1 cup (150g)',      category: 'Fruit' },
  { id: 89,  name: 'Guava',               hindi: 'अमरूद',          cal:  70, protein: 2.5, carbs: 15, fat: 1.0, fiber: 5.5, serving: '1 medium (150g)',   category: 'Fruit' },
  { id: 90,  name: 'Pomegranate',         hindi: 'अनार',           cal: 135, protein: 3.0, carbs: 31, fat: 1.8, fiber: 7.0, serving: '1 cup (170g)',      category: 'Fruit' },

  // ── Street / snacks ───────────────────────────────────────────────
  { id: 91,  name: 'Samosa',              hindi: 'समोसा',          cal: 260, protein: 4.0, carbs: 32, fat:13.0, fiber: 2.5, serving: '1 piece (100g)',    category: 'Snack' },
  { id: 92,  name: 'Pav Bhaji',           hindi: 'पाव भाजी',       cal: 380, protein: 9.0, carbs: 58, fat:13.0, fiber: 6.0, serving: '1 plate (300g)',    category: 'Street' },
  { id: 93,  name: 'Vada Pav',            hindi: 'वड़ा पाव',       cal: 290, protein: 7.0, carbs: 44, fat:10.0, fiber: 3.0, serving: '1 piece (130g)',    category: 'Street' },
  { id: 94,  name: 'Pani Puri',           hindi: 'पानी पूरी',      cal: 200, protein: 4.0, carbs: 30, fat: 7.0, fiber: 2.0, serving: '6 pieces',          category: 'Street' },
  { id: 95,  name: 'Bhel Puri',           hindi: 'भेल पूरी',       cal: 250, protein: 5.0, carbs: 42, fat: 7.0, fiber: 3.0, serving: '1 plate (150g)',    category: 'Street' },
  { id: 96,  name: 'Sev Puri',            hindi: 'सेव पूरी',       cal: 270, protein: 5.5, carbs: 38, fat:10.0, fiber: 2.5, serving: '1 plate (150g)',    category: 'Street' },
  { id: 97,  name: 'Dhokla',              hindi: 'ढोकला',          cal: 160, protein: 6.0, carbs: 26, fat: 3.5, fiber: 2.0, serving: '4 pieces (120g)',   category: 'Snack' },
  { id: 98,  name: 'Dahi Vada',           hindi: 'दही वड़ा',       cal: 220, protein: 8.0, carbs: 28, fat: 8.0, fiber: 2.0, serving: '2 pieces',          category: 'Snack' },
  { id: 99,  name: 'Roasted Makhana',     hindi: 'मखाना',          cal:  90, protein: 3.5, carbs: 16, fat: 2.0, fiber: 0.5, serving: '1 cup (30g)',       category: 'Snack' },
  { id: 100, name: 'Mixed Namkeen',       hindi: 'नमकीन',          cal: 260, protein: 6.0, carbs: 28, fat:14.0, fiber: 3.0, serving: '50g',               category: 'Snack' },

  // ── Sweets ────────────────────────────────────────────────────────
  { id: 101, name: 'Gulab Jamun',         hindi: 'गुलाब जामुन',    cal: 150, protein: 2.0, carbs: 20, fat: 7.0, fiber: 0.3, serving: '1 piece (40g)',     category: 'Sweet' },
  { id: 102, name: 'Jalebi',              hindi: 'जलेबी',          cal: 140, protein: 1.0, carbs: 22, fat: 6.0, fiber: 0.2, serving: '2 pieces (40g)',    category: 'Sweet' },
  { id: 103, name: 'Rasgulla',            hindi: 'रसगुल्ला',       cal: 120, protein: 3.0, carbs: 22, fat: 2.0, fiber: 0.1, serving: '1 piece (40g)',     category: 'Sweet' },
  { id: 104, name: 'Kheer',               hindi: 'खीर',            cal: 230, protein: 6.0, carbs: 34, fat: 8.0, fiber: 0.5, serving: '1 bowl (150ml)',    category: 'Sweet' },
  { id: 105, name: 'Barfi',               hindi: 'बर्फी',          cal: 170, protein: 3.0, carbs: 18, fat: 9.0, fiber: 0.2, serving: '1 piece (40g)',     category: 'Sweet' },
  { id: 106, name: 'Halwa',               hindi: 'हलवा',           cal: 280, protein: 3.5, carbs: 34, fat:14.0, fiber: 0.5, serving: '1 bowl (100g)',     category: 'Sweet' },

  // ── Beverages ─────────────────────────────────────────────────────
  { id: 107, name: 'Masala Chai',         hindi: 'चाय',            cal:  50, protein: 1.5, carbs:  7, fat: 2.0, fiber: 0.0, serving: '1 cup (150ml)',     category: 'Beverage' },
  { id: 108, name: 'Black Coffee',        hindi: 'ब्लैक कॉफ़ी',    cal:   5, protein: 0.3, carbs:  1, fat: 0.0, fiber: 0.0, serving: '1 cup (200ml)',     category: 'Beverage' },
  { id: 109, name: 'Filter Coffee',       hindi: 'फिल्टर कॉफ़ी',   cal:  90, protein: 3.0, carbs: 10, fat: 4.0, fiber: 0.0, serving: '1 cup (150ml)',     category: 'Beverage' },
  { id: 110, name: 'Green Tea',           hindi: 'ग्रीन टी',       cal:   3, protein: 0.0, carbs:  0, fat: 0.0, fiber: 0.0, serving: '1 cup (200ml)',     category: 'Beverage' },
  { id: 111, name: 'Nimbu Pani',          hindi: 'नींबू पानी',     cal:  40, protein: 0.2, carbs: 10, fat: 0.0, fiber: 0.2, serving: '1 glass (250ml)',   category: 'Beverage' },
  { id: 112, name: 'Coconut Water',       hindi: 'नारियल पानी',    cal:  45, protein: 1.5, carbs:  9, fat: 0.5, fiber: 2.5, serving: '1 glass (240ml)',   category: 'Beverage' },

  // ── Nuts & seeds ──────────────────────────────────────────────────
  { id: 113, name: 'Almonds',             hindi: 'बादाम',          cal: 160, protein: 6.0, carbs:  6, fat:14.0, fiber: 3.5, serving: '23 pieces (28g)',   category: 'Nuts' },
  { id: 114, name: 'Cashews',             hindi: 'काजू',           cal: 155, protein: 5.0, carbs:  9, fat:12.0, fiber: 1.0, serving: '18 pieces (28g)',   category: 'Nuts' },
  { id: 115, name: 'Walnuts',             hindi: 'अखरोट',          cal: 185, protein: 4.5, carbs:  4, fat:18.0, fiber: 2.0, serving: '14 halves (28g)',   category: 'Nuts' },
  { id: 116, name: 'Dates',               hindi: 'खजूर',           cal:  70, protein: 0.5, carbs: 18, fat: 0.1, fiber: 2.0, serving: '3 pieces (25g)',    category: 'Nuts' },
]
