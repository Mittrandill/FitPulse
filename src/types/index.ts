// Types & Interfaces

export type Tab = 'dashboard' | 'programs' | 'diet' | 'schedule' | 'coach' | 'profile';

export interface Habit {
    id: string;
    title: string;
    target: string;
    completed: boolean;
    icon: string;
    color: string;
}

export interface ChatMessage {
    role: 'user' | 'model';
    text?: string;
    image?: string;
    isImage?: boolean;
}

export interface WorkoutLog {
    id: string;
    activity: string;
    duration: number;
    calories: number;
    date: string;
}

export interface FoodLog {
    id: string;
    date: string;
    mealType: 'Breakfast' | 'Lunch' | 'Dinner' | 'Snack';
    name: string;
    calories: number;
    protein: string;
}

export interface WaterLog {
    id: string;
    date: string;
    amount: number; // ml
    time: string;
}

export interface Dish {
    id: string;
    name: string;
    calories: number;
    protein: string;
    image: string;
    ingredients: string[];
    category: 'Breakfast' | 'Lunch' | 'Dinner' | 'Snack';
}

export interface MealCategory {
    id: 'Breakfast' | 'Lunch' | 'Dinner' | 'Snack';
    name: string;
    image: string;
    description: string;
}

export interface Zone {
    id: string;
    name: string;
    count: string;
    color: string;
    image: string;
}

export interface FoodItem {
    id: string;
    name: string;
    calories: number;
    protein: string;
    serving: string;
}

export interface MealPlan {
    name: string;
    calories: string;
    protein: string;
    image: string | null; // base64
    recipe?: string;
}

export interface UserPreferences {
    diet: 'Balanced' | 'Keto' | 'Vegan' | 'High Protein' | 'Paleo';
    goal: 'Get Fit' | 'Build Muscle' | 'Lose Weight' | 'Endurance';
    name: string;
    height?: string; // cm
    weight?: string; // kg
    age?: number;
    gender?: 'Male' | 'Female' | 'Other';
    activityLevel?: 'Sedentary' | 'Lightly Active' | 'Moderately Active' | 'Very Active' | 'Extremely Active';
    unitSystem?: 'Metric' | 'Imperial';
}

export interface WorkoutPlan {
    title: string;
    duration: string;
    exercises: { name: string; reps: string }[];
    image: string | null;
}

export interface Program {
    id: string;
    title: string;
    duration: string;
    level: string;
    image?: string;
    description: string;
    color: string;
    type?: 'workout' | 'diet';
}

export interface DailyMeal {
    type: 'Breakfast' | 'Lunch' | 'Dinner' | 'Snack';
    name: string;
    calories: number;
    protein: string;
    completed: boolean;
}

export interface UserProgram {
    id: string;
    title: string;
    startDate: string;
    endDate: string;
    frequency?: number;
    status: 'active' | 'completed' | 'archived';
    type: 'AI' | 'MANUAL';
    category: 'WORKOUT' | 'DIET';
    dietSchedule?: { day: number, meals: DailyMeal[] }[]; // For diet programs
}

export interface ScheduledWorkout {
    date: string; // YYYY-MM-DD
    title: string;
    focus: string; // Muscle zone
    exercises: string[];
    completed: boolean;
    programId?: string;
}

export interface Exercise {
    id: string;
    name: string;
    target: string;
    equipment?: string;
    type?: string;
    muscle?: string;
}

export interface Challenge {
    id: string;
    title: string;
    duration: string;
    participants: string;
    image: string;
    description: string;
    joined: boolean;
}

export interface LeaderboardUser {
    rank: number;
    name: string;
    points: number;
    avatar: string;
    trend: 'up' | 'down' | 'same';
}

export interface Achievement {
    id: string;
    title: string;
    desc: string;
    icon: any;
    color: string;
    bg: string;
}
