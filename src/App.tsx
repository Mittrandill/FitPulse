// Main App.tsx - Organized imports from modular structure
// This file re-exports the original application with organized imports

import React, { useState, useEffect, useRef } from 'react';
import { createRoot } from 'react-dom/client';
import { GoogleGenAI } from "@google/genai";

// Icons
import {
    Activity,
    Flame,
    Droplets,
    Moon,
    Dumbbell,
    Zap,
    LayoutDashboard,
    CheckCircle2,
    Bot,
    User,
    ArrowRight,
    TrendingUp,
    Clock,
    Menu,
    X,
    Sparkles,
    Send,
    Plus,
    Trash2,
    Camera,
    Settings,
    LogOut,
    Image as ImageIcon,
    Loader2,
    RefreshCw,
    Calendar,
    Utensils,
    ChefHat,
    Play,
    BarChart3,
    ChevronRight,
    Trophy,
    Compass,
    Layers,
    CalendarRange,
    Search,
    BicepsFlexed,
    Timer,
    ChevronLeft,
    Pencil,
    Save,
    Ruler,
    Weight,
    AlertCircle,
    NotebookPen,
    History,
    Archive,
    Apple,
    Salad,
    Coffee,
    Sun,
    Sunset,
    Milk,
    Croissant,
    Pizza,
    Carrot,
    Beef,
    Wheat,
    Mic,
    MicOff,
    Info,
    Check,
    PlayCircle,
    StopCircle,
    Footprints,
    List,
    Youtube,
    AlertTriangle,
    Medal,
    Swords,
    Smile,
    Frown,
    Meh,
    Users,
    ShoppingBag,
    CheckSquare,
    Share2,
    Grid
} from 'lucide-react';

// Types
import type {
    Tab,
    Habit,
    ChatMessage,
    WorkoutLog,
    FoodLog,
    WaterLog,
    Dish,
    MealCategory,
    Zone,
    FoodItem,
    MealPlan,
    UserPreferences,
    WorkoutPlan,
    Program,
    DailyMeal,
    UserProgram,
    ScheduledWorkout,
    Exercise,
    Challenge,
    LeaderboardUser
} from './types';

// Constants
import { THEME } from './constants/theme';
import {
    EXERCISE_DB,
    FOOD_DB,
    ZONES,
    MEAL_CATEGORIES,
    CHALLENGES,
    LEADERBOARD,
    ACHIEVEMENTS,
    PROGRAMS
} from './constants/data';

// Utils
import {
    getTodayDateString,
    formatTime,
    getDaysInMonth,
    getFirstDayOfMonth
} from './utils/helpers';

// Components
import { MetricCard, Toast } from './components/ui';
import { ActivityChart, WeightChart } from './components/charts';
import { ApiKeyGate } from './components/ApiKeyGate';

// Re-export types for external use
export * from './types';
export { THEME } from './constants/theme';
export {
    EXERCISE_DB,
    FOOD_DB,
    ZONES,
    MEAL_CATEGORIES,
    CHALLENGES,
    LEADERBOARD,
    ACHIEVEMENTS,
    PROGRAMS
} from './constants/data';

// Note: The main App component and its implementation remain in index.tsx
// This file serves as the organized entry point for imports
