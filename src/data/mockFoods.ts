import { FoodItem } from '../types';

export const MOCK_FOODS: FoodItem[] = [
  // ─── Breads ───────────────────────────────────────────
  { id: 1,  name: 'Roti / Phulka',          nameHindi: 'रोटी',         category: 'Breads',   caloriesPerServing: 70,  proteinG: 2.5, carbsG: 14,  fatG: 0.5, fiberG: 1.2, sodiumMg: 1,   servingSize: '1 roti (30g)',  servingWeightG: 30 },
  { id: 2,  name: 'Aloo Paratha',            nameHindi: 'आलू पराठा',    category: 'Breads',   caloriesPerServing: 200, proteinG: 4.5, carbsG: 30,  fatG: 7.5, fiberG: 2,   sodiumMg: 180, servingSize: '1 paratha (80g)',servingWeightG: 80 },
  { id: 3,  name: 'Gobi Paratha',            nameHindi: 'गोबी पराठा',   category: 'Breads',   caloriesPerServing: 185, proteinG: 4,   carbsG: 28,  fatG: 7,   fiberG: 2.5, sodiumMg: 160, servingSize: '1 paratha (75g)',servingWeightG: 75 },
  { id: 4,  name: 'Plain Paratha',           nameHindi: 'पराठा',        category: 'Breads',   caloriesPerServing: 150, proteinG: 3.5, carbsG: 22,  fatG: 5.5, fiberG: 1.5, sodiumMg: 140, servingSize: '1 paratha (60g)',servingWeightG: 60 },
  { id: 5,  name: 'Puri',                    nameHindi: 'पूरी',          category: 'Breads',   caloriesPerServing: 140, proteinG: 3,   carbsG: 18,  fatG: 6.5, fiberG: 1,   sodiumMg: 120, servingSize: '1 puri (50g)',  servingWeightG: 50 },
  { id: 6,  name: 'Naan',                    nameHindi: 'नान',           category: 'Breads',   caloriesPerServing: 260, proteinG: 8,   carbsG: 45,  fatG: 5,   fiberG: 1.5, sodiumMg: 420, servingSize: '1 naan (90g)',  servingWeightG: 90 },
  { id: 7,  name: 'Thepla',                  nameHindi: 'थेपला',         category: 'Breads',   caloriesPerServing: 130, proteinG: 4,   carbsG: 18,  fatG: 5,   fiberG: 2.5, sodiumMg: 150, servingSize: '1 thepla (50g)',servingWeightG: 50 },

  // ─── Dal & Lentils ────────────────────────────────────
  { id: 10, name: 'Dal Tadka',               nameHindi: 'दाल तड़का',     category: 'Dal',      caloriesPerServing: 180, proteinG: 11,  carbsG: 24,  fatG: 5,   fiberG: 5,   sodiumMg: 320, servingSize: '1 bowl (200ml)',servingWeightG: 200 },
  { id: 11, name: 'Dal Makhani',             nameHindi: 'दाल मखनी',     category: 'Dal',      caloriesPerServing: 240, proteinG: 12,  carbsG: 26,  fatG: 10,  fiberG: 7,   sodiumMg: 480, servingSize: '1 bowl (200ml)',servingWeightG: 200 },
  { id: 12, name: 'Rajma',                   nameHindi: 'राजमा',         category: 'Dal',      caloriesPerServing: 195, proteinG: 13,  carbsG: 28,  fatG: 4,   fiberG: 8,   sodiumMg: 350, servingSize: '1 bowl (200ml)',servingWeightG: 200 },
  { id: 13, name: 'Chole / Chana Masala',   nameHindi: 'छोले',          category: 'Dal',      caloriesPerServing: 210, proteinG: 12,  carbsG: 30,  fatG: 6,   fiberG: 9,   sodiumMg: 420, servingSize: '1 bowl (200ml)',servingWeightG: 200 },
  { id: 14, name: 'Sambar',                  nameHindi: 'सांबर',         category: 'Dal',      caloriesPerServing: 120, proteinG: 7,   carbsG: 18,  fatG: 3,   fiberG: 5,   sodiumMg: 550, servingSize: '1 bowl (200ml)',servingWeightG: 200 },
  { id: 15, name: 'Moong Dal',               nameHindi: 'मूंग दाल',      category: 'Dal',      caloriesPerServing: 150, proteinG: 10,  carbsG: 22,  fatG: 3,   fiberG: 6,   sodiumMg: 280, servingSize: '1 bowl (200ml)',servingWeightG: 200 },

  // ─── Rice ─────────────────────────────────────────────
  { id: 20, name: 'Steamed Rice',            nameHindi: 'सादा चावल',    category: 'Rice',     caloriesPerServing: 240, proteinG: 5,   carbsG: 53,  fatG: 0.5, fiberG: 0.8, sodiumMg: 5,   servingSize: '1 cup cooked (180g)',servingWeightG: 180 },
  { id: 21, name: 'Jeera Rice',              nameHindi: 'जीरा राइस',    category: 'Rice',     caloriesPerServing: 280, proteinG: 5.5, carbsG: 54,  fatG: 5,   fiberG: 1,   sodiumMg: 200, servingSize: '1 cup (200g)',  servingWeightG: 200 },
  { id: 22, name: 'Veg Biryani',             nameHindi: 'वेज बिरयानी',  category: 'Rice',     caloriesPerServing: 350, proteinG: 8,   carbsG: 60,  fatG: 9,   fiberG: 3,   sodiumMg: 480, servingSize: '1 plate (280g)',servingWeightG: 280 },
  { id: 23, name: 'Khichdi',                 nameHindi: 'खिचड़ी',        category: 'Rice',     caloriesPerServing: 200, proteinG: 9,   carbsG: 32,  fatG: 5,   fiberG: 4,   sodiumMg: 300, servingSize: '1 bowl (200g)', servingWeightG: 200 },
  { id: 24, name: 'Curd Rice',               nameHindi: 'दही राइस',     category: 'Rice',     caloriesPerServing: 210, proteinG: 7,   carbsG: 36,  fatG: 5,   fiberG: 0.5, sodiumMg: 200, servingSize: '1 bowl (220g)', servingWeightG: 220 },

  // ─── Sabzi / Vegetables ───────────────────────────────
  { id: 30, name: 'Aloo Gobi',               nameHindi: 'आलू गोबी',     category: 'Sabzi',    caloriesPerServing: 160, proteinG: 4,   carbsG: 22,  fatG: 7,   fiberG: 4,   sodiumMg: 280, servingSize: '1 katori (150g)',servingWeightG: 150 },
  { id: 31, name: 'Bhindi Masala',           nameHindi: 'भिंडी मसाला',  category: 'Sabzi',    caloriesPerServing: 130, proteinG: 3.5, carbsG: 12,  fatG: 8,   fiberG: 3.5, sodiumMg: 260, servingSize: '1 katori (150g)',servingWeightG: 150 },
  { id: 32, name: 'Baingan Bharta',          nameHindi: 'बैंगन भर्ता',  category: 'Sabzi',    caloriesPerServing: 100, proteinG: 3,   carbsG: 10,  fatG: 6,   fiberG: 3.5, sodiumMg: 300, servingSize: '1 katori (150g)',servingWeightG: 150 },
  { id: 33, name: 'Aloo Matar',              nameHindi: 'आलू मटर',      category: 'Sabzi',    caloriesPerServing: 175, proteinG: 5,   carbsG: 25,  fatG: 7,   fiberG: 4,   sodiumMg: 290, servingSize: '1 katori (150g)',servingWeightG: 150 },
  { id: 34, name: 'Mixed Veg',               nameHindi: 'मिक्स वेज',    category: 'Sabzi',    caloriesPerServing: 140, proteinG: 4,   carbsG: 18,  fatG: 6,   fiberG: 4,   sodiumMg: 320, servingSize: '1 katori (150g)',servingWeightG: 150 },

  // ─── Paneer ───────────────────────────────────────────
  { id: 40, name: 'Palak Paneer',            nameHindi: 'पालक पनीर',    category: 'Paneer',   caloriesPerServing: 280, proteinG: 16,  carbsG: 12,  fatG: 19,  fiberG: 3,   sodiumMg: 380, servingSize: '1 katori (200g)',servingWeightG: 200 },
  { id: 41, name: 'Paneer Butter Masala',    nameHindi: 'पनीर बटर मसाला',category:'Paneer',  caloriesPerServing: 340, proteinG: 16,  carbsG: 15,  fatG: 25,  fiberG: 2,   sodiumMg: 520, servingSize: '1 katori (200g)',servingWeightG: 200 },
  { id: 42, name: 'Kadai Paneer',            nameHindi: 'कढ़ाई पनीर',    category: 'Paneer',   caloriesPerServing: 300, proteinG: 15,  carbsG: 14,  fatG: 22,  fiberG: 3,   sodiumMg: 430, servingSize: '1 katori (200g)',servingWeightG: 200 },
  { id: 43, name: 'Paneer Bhurji',           nameHindi: 'पनीर भुर्जी',  category: 'Paneer',   caloriesPerServing: 260, proteinG: 18,  carbsG: 8,   fatG: 18,  fiberG: 2,   sodiumMg: 360, servingSize: '1 katori (150g)',servingWeightG: 150 },
  { id: 44, name: 'Matar Paneer',            nameHindi: 'मटर पनीर',     category: 'Paneer',   caloriesPerServing: 290, proteinG: 14,  carbsG: 18,  fatG: 19,  fiberG: 4,   sodiumMg: 390, servingSize: '1 katori (200g)',servingWeightG: 200 },
  { id: 45, name: 'Paneer (raw)',             nameHindi: 'पनीर',          category: 'Paneer',   caloriesPerServing: 265, proteinG: 18,  carbsG: 4,   fatG: 20,  fiberG: 0,   sodiumMg: 30,  servingSize: '100g',           servingWeightG: 100 },

  // ─── Breakfast ────────────────────────────────────────
  { id: 50, name: 'Poha',                    nameHindi: 'पोहा',           category: 'Breakfast',caloriesPerServing: 180, proteinG: 3.5, carbsG: 35,  fatG: 4,   fiberG: 1.5, sodiumMg: 200, servingSize: '1 plate (150g)', servingWeightG: 150 },
  { id: 51, name: 'Upma',                    nameHindi: 'उपमा',           category: 'Breakfast',caloriesPerServing: 200, proteinG: 5,   carbsG: 32,  fatG: 6,   fiberG: 2,   sodiumMg: 280, servingSize: '1 plate (180g)', servingWeightG: 180 },
  { id: 52, name: 'Idli',                    nameHindi: 'इडली',           category: 'Breakfast',caloriesPerServing: 60,  proteinG: 2.5, carbsG: 12,  fatG: 0.4, fiberG: 0.5, sodiumMg: 100, servingSize: '1 idli (50g)',   servingWeightG: 50 },
  { id: 53, name: 'Plain Dosa',              nameHindi: 'डोसा',           category: 'Breakfast',caloriesPerServing: 160, proteinG: 5,   carbsG: 28,  fatG: 4.5, fiberG: 1,   sodiumMg: 180, servingSize: '1 dosa (80g)',   servingWeightG: 80 },
  { id: 54, name: 'Masala Dosa',             nameHindi: 'मसाला डोसा',    category: 'Breakfast',caloriesPerServing: 280, proteinG: 7,   carbsG: 45,  fatG: 9,   fiberG: 2,   sodiumMg: 300, servingSize: '1 dosa (150g)',  servingWeightG: 150 },
  { id: 55, name: 'Moong Dal Cheela',        nameHindi: 'चीला',           category: 'Breakfast',caloriesPerServing: 150, proteinG: 9,   carbsG: 20,  fatG: 4.5, fiberG: 3,   sodiumMg: 180, servingSize: '1 cheela (80g)', servingWeightG: 80 },
  { id: 56, name: 'Besan Cheela',            nameHindi: 'बेसन चीला',     category: 'Breakfast',caloriesPerServing: 145, proteinG: 8,   carbsG: 18,  fatG: 5,   fiberG: 3,   sodiumMg: 175, servingSize: '1 cheela (80g)', servingWeightG: 80 },

  // ─── High Protein Sources ─────────────────────────────
  { id: 60, name: 'Soya Chunks Curry',       nameHindi: 'सोया चंक्स',   category: 'Protein',  caloriesPerServing: 190, proteinG: 22,  carbsG: 14,  fatG: 5,   fiberG: 4,   sodiumMg: 350, servingSize: '1 katori (150g)',servingWeightG: 150 },
  { id: 61, name: 'Sprouts Salad',           nameHindi: 'स्प्राउट्स',   category: 'Protein',  caloriesPerServing: 110, proteinG: 8,   carbsG: 16,  fatG: 1,   fiberG: 5,   sodiumMg: 50,  servingSize: '1 bowl (150g)',  servingWeightG: 150 },
  { id: 62, name: 'Chana Salad',             nameHindi: 'चना सलाद',     category: 'Protein',  caloriesPerServing: 160, proteinG: 9,   carbsG: 25,  fatG: 2,   fiberG: 7,   sodiumMg: 100, servingSize: '1 bowl (150g)',  servingWeightG: 150 },
  { id: 63, name: 'Tofu Bhurji',             nameHindi: 'टोफू भुर्जी',  category: 'Protein',  caloriesPerServing: 145, proteinG: 14,  carbsG: 6,   fatG: 8,   fiberG: 2,   sodiumMg: 280, servingSize: '1 katori (150g)',servingWeightG: 150 },
  { id: 64, name: 'Sattu Drink',             nameHindi: 'सत्तू',         category: 'Protein',  caloriesPerServing: 130, proteinG: 8,   carbsG: 22,  fatG: 2,   fiberG: 4,   sodiumMg: 200, servingSize: '1 glass (250ml)',servingWeightG: 250 },

  // ─── Dairy ────────────────────────────────────────────
  { id: 70, name: 'Full Fat Milk',           nameHindi: 'दूध',            category: 'Dairy',    caloriesPerServing: 150, proteinG: 8,   carbsG: 12,  fatG: 8,   fiberG: 0,   sodiumMg: 120, servingSize: '1 glass (250ml)',servingWeightG: 250 },
  { id: 71, name: 'Toned Milk',              nameHindi: 'टोंड दूध',      category: 'Dairy',    caloriesPerServing: 120, proteinG: 8,   carbsG: 12,  fatG: 4,   fiberG: 0,   sodiumMg: 120, servingSize: '1 glass (250ml)',servingWeightG: 250 },
  { id: 72, name: 'Curd / Dahi',             nameHindi: 'दही',            category: 'Dairy',    caloriesPerServing: 100, proteinG: 5,   carbsG: 8,   fatG: 4,   fiberG: 0,   sodiumMg: 80,  servingSize: '1 katori (150g)',servingWeightG: 150 },
  { id: 73, name: 'Lassi (Sweet)',           nameHindi: 'लस्सी',          category: 'Dairy',    caloriesPerServing: 180, proteinG: 6,   carbsG: 28,  fatG: 5,   fiberG: 0,   sodiumMg: 100, servingSize: '1 glass (300ml)',servingWeightG: 300 },
  { id: 74, name: 'Buttermilk / Chaas',     nameHindi: 'छाछ',            category: 'Dairy',    caloriesPerServing: 50,  proteinG: 3,   carbsG: 5,   fatG: 1.5, fiberG: 0,   sodiumMg: 200, servingSize: '1 glass (250ml)',servingWeightG: 250 },
  { id: 75, name: 'Raita',                   nameHindi: 'रायता',          category: 'Dairy',    caloriesPerServing: 80,  proteinG: 4,   carbsG: 8,   fatG: 3,   fiberG: 1,   sodiumMg: 150, servingSize: '1 katori (150g)',servingWeightG: 150 },

  // ─── Fruits ───────────────────────────────────────────
  { id: 80, name: 'Banana',                  nameHindi: 'केला',            category: 'Fruits',   caloriesPerServing: 105, proteinG: 1.3, carbsG: 27,  fatG: 0.4, fiberG: 3.1, sodiumMg: 1,   servingSize: '1 medium (120g)', servingWeightG: 120 },
  { id: 81, name: 'Apple',                   nameHindi: 'सेब',             category: 'Fruits',   caloriesPerServing: 80,  proteinG: 0.4, carbsG: 21,  fatG: 0.2, fiberG: 3.3, sodiumMg: 1,   servingSize: '1 medium (150g)', servingWeightG: 150 },
  { id: 82, name: 'Mango',                   nameHindi: 'आम',              category: 'Fruits',   caloriesPerServing: 130, proteinG: 1,   carbsG: 32,  fatG: 0.6, fiberG: 2.5, sodiumMg: 2,   servingSize: '1 cup sliced (165g)',servingWeightG: 165 },
  { id: 83, name: 'Papaya',                  nameHindi: 'पपीता',           category: 'Fruits',   caloriesPerServing: 60,  proteinG: 0.7, carbsG: 15,  fatG: 0.2, fiberG: 2,   sodiumMg: 10,  servingSize: '1 cup (145g)',    servingWeightG: 145 },
  { id: 84, name: 'Guava',                   nameHindi: 'अमरूद',           category: 'Fruits',   caloriesPerServing: 55,  proteinG: 2.6, carbsG: 12,  fatG: 0.9, fiberG: 5.4, sodiumMg: 2,   servingSize: '1 medium (100g)', servingWeightG: 100 },
  { id: 85, name: 'Pomegranate',             nameHindi: 'अनार',            category: 'Fruits',   caloriesPerServing: 83,  proteinG: 1.7, carbsG: 19,  fatG: 1.2, fiberG: 3.3, sodiumMg: 3,   servingSize: '1/2 cup arils (87g)',servingWeightG: 87 },

  // ─── Beverages ────────────────────────────────────────
  { id: 90, name: 'Masala Chai',             nameHindi: 'चाय',             category: 'Beverages',caloriesPerServing: 50,  proteinG: 1.5, carbsG: 7,   fatG: 2,   fiberG: 0,   sodiumMg: 20,  servingSize: '1 cup (150ml)',  servingWeightG: 150 },
  { id: 91, name: 'Green Tea',               nameHindi: 'ग्रीन टी',        category: 'Beverages',caloriesPerServing: 2,   proteinG: 0,   carbsG: 0.5, fatG: 0,   fiberG: 0,   sodiumMg: 2,   servingSize: '1 cup (240ml)',  servingWeightG: 240 },
  { id: 92, name: 'Coconut Water',           nameHindi: 'नारियल पानी',     category: 'Beverages',caloriesPerServing: 60,  proteinG: 0.6, carbsG: 15,  fatG: 0.2, fiberG: 0,   sodiumMg: 250, servingSize: '1 glass (250ml)',servingWeightG: 250 },
  { id: 93, name: 'Nimbu Paani',             nameHindi: 'नींबू पानी',      category: 'Beverages',caloriesPerServing: 40,  proteinG: 0.2, carbsG: 10,  fatG: 0,   fiberG: 0,   sodiumMg: 200, servingSize: '1 glass (250ml)',servingWeightG: 250 },

  // ─── Snacks ───────────────────────────────────────────
  { id: 100,name: 'Samosa',                  nameHindi: 'समोसा',           category: 'Snacks',   caloriesPerServing: 260, proteinG: 4,   carbsG: 32,  fatG: 13,  fiberG: 2.5, sodiumMg: 380, servingSize: '1 piece (100g)', servingWeightG: 100 },
  { id: 101,name: 'Dhokla',                  nameHindi: 'ढोकला',           category: 'Snacks',   caloriesPerServing: 160, proteinG: 7,   carbsG: 28,  fatG: 3.5, fiberG: 2,   sodiumMg: 480, servingSize: '4 pieces (100g)',servingWeightG: 100 },
  { id: 102,name: 'Bhel Puri',               nameHindi: 'भेल पूरी',        category: 'Snacks',   caloriesPerServing: 180, proteinG: 5,   carbsG: 32,  fatG: 5,   fiberG: 2,   sodiumMg: 320, servingSize: '1 plate (150g)', servingWeightG: 150 },
  { id: 103,name: 'Khandvi',                 nameHindi: 'खांडवी',          category: 'Snacks',   caloriesPerServing: 120, proteinG: 6,   carbsG: 14,  fatG: 5,   fiberG: 1.5, sodiumMg: 300, servingSize: '5-6 pieces (80g)',servingWeightG: 80 },
  { id: 104,name: 'Roasted Makhana',         nameHindi: 'मखाना',           category: 'Snacks',   caloriesPerServing: 90,  proteinG: 3.5, carbsG: 16,  fatG: 2,   fiberG: 0.5, sodiumMg: 50,  servingSize: '1 cup (30g)',    servingWeightG: 30 },
  { id: 105,name: 'Peanuts (roasted)',       nameHindi: 'मूंगफली',         category: 'Snacks',   caloriesPerServing: 165, proteinG: 7,   carbsG: 5,   fatG: 14,  fiberG: 2.5, sodiumMg: 115, servingSize: 'Small handful (30g)',servingWeightG: 30 },

  // ─── Street Food ──────────────────────────────────────
  { id: 110,name: 'Pav Bhaji',               nameHindi: 'पाव भाजी',       category: 'Street Food',caloriesPerServing: 380, proteinG: 9,  carbsG: 58,  fatG: 13,  fiberG: 6,   sodiumMg: 620, servingSize: '2 pav + bhaji (300g)',servingWeightG: 300 },
  { id: 111,name: 'Vada Pav',                nameHindi: 'वड़ा पाव',        category: 'Street Food',caloriesPerServing: 290, proteinG: 7,  carbsG: 44,  fatG: 10,  fiberG: 3,   sodiumMg: 420, servingSize: '1 piece (130g)', servingWeightG: 130 },
  { id: 112,name: 'Chole Kulche',            nameHindi: 'छोले कुलचे',      category: 'Street Food',caloriesPerServing: 420, proteinG: 15, carbsG: 66,  fatG: 11,  fiberG: 10,  sodiumMg: 680, servingSize: '1 plate',        servingWeightG: 280 },
  { id: 113,name: 'Pani Puri / Golgappa',   nameHindi: 'पानी पूरी',       category: 'Street Food',caloriesPerServing: 180, proteinG: 4,  carbsG: 28,  fatG: 6,   fiberG: 3,   sodiumMg: 300, servingSize: '6 pieces',       servingWeightG: 100 },
];

export const FOOD_CATEGORIES = [
  'All', 'Breads', 'Dal', 'Rice', 'Sabzi', 'Paneer', 'Breakfast',
  'Protein', 'Dairy', 'Fruits', 'Beverages', 'Snacks', 'Street Food',
];

export function searchFoods(query: string, category?: string): FoodItem[] {
  let results = MOCK_FOODS;
  if (category && category !== 'All') {
    results = results.filter(f => f.category === category);
  }
  if (query.trim()) {
    const q = query.toLowerCase();
    results = results.filter(f =>
      f.name.toLowerCase().includes(q) ||
      (f.nameHindi && f.nameHindi.includes(q)) ||
      f.category.toLowerCase().includes(q)
    );
  }
  return results;
}

export function getFoodById(id: number): FoodItem | undefined {
  return MOCK_FOODS.find(f => f.id === id);
}
