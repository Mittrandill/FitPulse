import { Footprints, Flame, Trophy, Sun } from 'lucide-react';
import type { Exercise, FoodItem, Zone, MealCategory, Challenge, LeaderboardUser, Program, Achievement } from '../types';

// --- Exercise Database ---
export const EXERCISE_DB: Exercise[] = [
    { id: 'ex1', name: 'Bench Press', target: 'Chest', equipment: 'Barbell', type: 'Strength' },
    { id: 'ex2', name: 'Push Ups', target: 'Chest', equipment: 'Bodyweight', type: 'Strength' },
    { id: 'ex3', name: 'Incline Dumbbell Press', target: 'Chest', equipment: 'Dumbbell', type: 'Strength' },
    { id: 'ex4', name: 'Cable Flyes', target: 'Chest', equipment: 'Cable', type: 'Strength' },
    { id: 'ex5', name: 'Pull Ups', target: 'Back', equipment: 'Bodyweight', type: 'Strength' },
    { id: 'ex6', name: 'Barbell Rows', target: 'Back', equipment: 'Barbell', type: 'Strength' },
    { id: 'ex7', name: 'Lat Pulldowns', target: 'Back', equipment: 'Cable', type: 'Strength' },
    { id: 'ex8', name: 'Deadlifts', target: 'Legs', equipment: 'Barbell', type: 'Strength' },
    { id: 'ex9', name: 'Squats', target: 'Legs', equipment: 'Barbell', type: 'Strength' },
    { id: 'ex10', name: 'Leg Press', target: 'Legs', equipment: 'Machine', type: 'Strength' },
    { id: 'ex11', name: 'Lunges', target: 'Legs', equipment: 'Bodyweight', type: 'Strength' },
    { id: 'ex12', name: 'Shoulder Press', target: 'Shoulders', equipment: 'Dumbbell', type: 'Strength' },
    { id: 'ex13', name: 'Lateral Raises', target: 'Shoulders', equipment: 'Dumbbell', type: 'Strength' },
    { id: 'ex14', name: 'Bicep Curls', target: 'Arms', equipment: 'Dumbbell', type: 'Strength' },
    { id: 'ex15', name: 'Tricep Extensions', target: 'Arms', equipment: 'Cable', type: 'Strength' },
    { id: 'ex16', name: 'Plank', target: 'Core', equipment: 'Bodyweight', type: 'Strength' },
    { id: 'ex17', name: 'Crunches', target: 'Core', equipment: 'Bodyweight', type: 'Strength' },
    { id: 'ex18', name: 'Leg Raises', target: 'Core', equipment: 'Bodyweight', type: 'Strength' },
    { id: 'ex19', name: 'Burpees', target: 'Cardio', equipment: 'Bodyweight', type: 'Cardio' },
    { id: 'ex20', name: 'Jump Rope', target: 'Cardio', equipment: 'Rope', type: 'Cardio' },
    { id: 'ex21', name: 'Running', target: 'Cardio', equipment: 'None', type: 'Cardio' },
];

// --- Food Database ---
export const FOOD_DB: FoodItem[] = [
    { id: 'f1', name: 'Egg (Boiled)', calories: 70, protein: '6g', serving: '1 large' },
    { id: 'f2', name: 'Chicken Breast', calories: 165, protein: '31g', serving: '100g' },
    { id: 'f3', name: 'Rice (White, Cooked)', calories: 130, protein: '2g', serving: '100g' },
    { id: 'f4', name: 'Oatmeal', calories: 150, protein: '5g', serving: '1 cup cooked' },
    { id: 'f5', name: 'Banana', calories: 105, protein: '1g', serving: '1 medium' },
    { id: 'f6', name: 'Apple', calories: 95, protein: '0.5g', serving: '1 medium' },
    { id: 'f7', name: 'Greek Yogurt', calories: 100, protein: '10g', serving: '100g' },
    { id: 'f8', name: 'Almonds', calories: 160, protein: '6g', serving: '30g' },
    { id: 'f9', name: 'Salmon', calories: 208, protein: '20g', serving: '100g' },
    { id: 'f10', name: 'Broccoli', calories: 55, protein: '3.7g', serving: '1 cup' },
    { id: 'f11', name: 'Protein Shake', calories: 120, protein: '24g', serving: '1 scoop' },
    { id: 'f12', name: 'Avocado', calories: 160, protein: '2g', serving: '1/2 fruit' },
    { id: 'f13', name: 'Tuna (Canned)', calories: 120, protein: '20g', serving: '1 can' },
    { id: 'f14', name: 'Pasta (Cooked)', calories: 220, protein: '8g', serving: '1 cup' },
    { id: 'f15', name: 'Peanut Butter', calories: 190, protein: '8g', serving: '2 tbsp' },
    { id: 'f16', name: 'Milk (Semi-skimmed)', calories: 100, protein: '7g', serving: '200ml' },
    { id: 'f17', name: 'Bread (Whole wheat)', calories: 80, protein: '4g', serving: '1 slice' },
];

// --- Zones Database ---
export const ZONES: Zone[] = [
    { id: 'Chest', name: 'Chest', count: '4 Exercises', color: 'bg-blue-500', image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=400' },
    { id: 'Back', name: 'Back', count: '3 Exercises', color: 'bg-purple-500', image: 'https://images.unsplash.com/photo-1603287681836-e60567a2d119?q=80&w=400' },
    { id: 'Legs', name: 'Legs', count: '4 Exercises', color: 'bg-orange-500', image: 'https://images.unsplash.com/photo-1434608519344-49d77a699ded?q=80&w=400' },
    { id: 'Arms', name: 'Arms', count: '2 Exercises', color: 'bg-red-500', image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=400' },
    { id: 'Shoulders', name: 'Shoulders', count: '2 Exercises', color: 'bg-indigo-500', image: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=400' },
    { id: 'Core', name: 'Core', count: '3 Exercises', color: 'bg-[#ccf303]', image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=400' },
    { id: 'Cardio', name: 'Cardio', count: '3 Exercises', color: 'bg-pink-500', image: 'https://images.unsplash.com/photo-1538805060504-6335d7aa1a72?q=80&w=400' },
];

// --- Meal Categories ---
export const MEAL_CATEGORIES: MealCategory[] = [
    { id: 'Breakfast', name: 'Breakfast', image: 'https://images.unsplash.com/photo-1533089862017-5614ec87e27e?q=80&w=400', description: 'Start your day right' },
    { id: 'Lunch', name: 'Lunch', image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=400', description: 'Power through the day' },
    { id: 'Dinner', name: 'Dinner', image: 'https://images.unsplash.com/photo-1467003909585-2f8a7270028d?q=80&w=400', description: 'Recovery meals' },
    { id: 'Snack', name: 'Snacks', image: 'https://images.unsplash.com/photo-1599599810769-bcde5a8158fa?q=80&w=400', description: 'Healthy bites' },
];

// --- Challenges ---
export const CHALLENGES: Challenge[] = [
    { id: 'plank30', title: '30-Day Plank Challenge', duration: '30 Days', participants: '12.5k', image: 'https://images.unsplash.com/photo-1566241440091-ec10de8db2e1?q=80&w=400', description: 'Strengthen your core with daily planks increasing in duration.', joined: false },
    { id: 'steps10k', title: '10k Steps Daily', duration: 'Ongoing', participants: '45k', image: 'https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?q=80&w=400', description: 'Walk your way to health. Hit 10,000 steps every single day.', joined: true },
    { id: 'sugarfree', title: 'Sugar Detox', duration: '14 Days', participants: '8.2k', image: 'https://images.unsplash.com/photo-1499946981954-e7f4b234d7fa?q=80&w=400', description: 'Cut out added sugars for 2 weeks and reset your palate.', joined: false },
];

// --- Leaderboard ---
export const LEADERBOARD: LeaderboardUser[] = [
    { rank: 1, name: "Sarah Connor", points: 12500, avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100", trend: 'up' },
    { rank: 2, name: "Mike Ross", points: 11200, avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100", trend: 'same' },
    { rank: 3, name: "Jessica P.", points: 10850, avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100", trend: 'up' },
    { rank: 4, name: "You", points: 9450, avatar: "", trend: 'up' },
    { rank: 5, name: "John Doe", points: 9200, avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100", trend: 'down' },
];

// --- Achievements ---
export const ACHIEVEMENTS: Achievement[] = [
    { id: 'first_step', title: 'First Step', desc: 'Complete your first workout', icon: Footprints, color: 'text-blue-400', bg: 'bg-blue-400/10' },
    { id: 'on_fire', title: 'On Fire', desc: 'Reach a 3-day streak', icon: Flame, color: 'text-orange-500', bg: 'bg-orange-500/10' },
    { id: 'dedicated', title: 'Dedicated', desc: 'Complete 10 workouts', icon: Trophy, color: 'text-[#ccf303]', bg: 'bg-[#ccf303]/10' },
    { id: 'early_bird', title: 'Early Bird', desc: 'Workout before 8 AM', icon: Sun, color: 'text-yellow-400', bg: 'bg-yellow-400/10' },
];

// --- Programs ---
export const PROGRAMS: Program[] = [
    { id: 'week', title: '7-Day Shred', duration: '1 Week', level: 'Intense', description: 'Quick fat loss program.', color: 'from-orange-500 to-red-600', type: 'workout' },
    { id: 'month', title: '30-Day Power', duration: '1 Month', level: 'Intermediate', description: 'Build strength foundation.', color: 'from-blue-500 to-cyan-400', type: 'workout' },
    { id: 'quarter', title: '90-Day Transformation', duration: '3 Months', level: 'Advanced', description: 'Complete body overhaul.', color: 'from-[#ccf303] to-lime-600', type: 'workout' },
];
