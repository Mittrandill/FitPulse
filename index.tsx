import React, { useState, useEffect, useRef } from 'react';
import { createRoot } from 'react-dom/client';
import { GoogleGenAI } from "@google/genai";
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

// --- Types & Constants ---

type Tab = 'dashboard' | 'programs' | 'diet' | 'schedule' | 'coach' | 'profile';

interface Habit {
    id: string;
    title: string;
    target: string;
    completed: boolean;
    icon: string;
    color: string;
}

interface ChatMessage {
    role: 'user' | 'model';
    text?: string;
    image?: string;
    isImage?: boolean;
}

interface WorkoutLog {
    id: string;
    activity: string;
    duration: number;
    calories: number;
    date: string;
}

interface FoodLog {
    id: string;
    date: string;
    mealType: 'Breakfast' | 'Lunch' | 'Dinner' | 'Snack';
    name: string;
    calories: number;
    protein: string;
}

interface WaterLog {
    id: string;
    date: string;
    amount: number; // ml
    time: string;
}

interface Dish {
    id: string;
    name: string;
    calories: number;
    protein: string;
    image: string;
    ingredients: string[];
    category: 'Breakfast' | 'Lunch' | 'Dinner' | 'Snack';
}

interface MealCategory {
    id: 'Breakfast' | 'Lunch' | 'Dinner' | 'Snack';
    name: string;
    image: string;
    description: string;
}

interface Zone {
    id: string;
    name: string;
    count: string;
    color: string;
    image: string;
}

interface FoodItem {
    id: string;
    name: string;
    calories: number;
    protein: string;
    serving: string;
}

interface MealPlan {
    name: string;
    calories: string;
    protein: string;
    image: string | null; // base64
    recipe?: string;
}

interface UserPreferences {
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

interface WorkoutPlan {
    title: string;
    duration: string;
    exercises: { name: string; reps: string }[];
    image: string | null;
}

interface Program {
    id: string;
    title: string;
    duration: string;
    level: string;
    image?: string;
    description: string;
    color: string;
    type?: 'workout' | 'diet';
}

interface DailyMeal {
    type: 'Breakfast' | 'Lunch' | 'Dinner' | 'Snack';
    name: string;
    calories: number;
    protein: string;
    completed: boolean;
}

interface UserProgram {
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

interface ScheduledWorkout {
    date: string; // YYYY-MM-DD
    title: string;
    focus: string; // Muscle zone
    exercises: string[];
    completed: boolean;
    programId?: string;
}

interface Exercise {
    id: string;
    name: string;
    target: string;
    equipment?: string;
    type?: string;
    muscle?: string;
}

interface Challenge {
    id: string;
    title: string;
    duration: string;
    participants: string;
    image: string;
    description: string;
    joined: boolean;
}

interface LeaderboardUser {
    rank: number;
    name: string;
    points: number;
    avatar: string;
    trend: 'up' | 'down' | 'same';
}

// --- Exercise Database ---
const EXERCISE_DB: Exercise[] = [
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
const FOOD_DB: FoodItem[] = [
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

const THEME = {
    bg: 'bg-gradient-to-br from-zinc-950 via-zinc-900 to-black',
    card: 'bg-zinc-900/60 backdrop-blur-md',
    cardHover: 'hover:bg-zinc-800/60',
    primary: 'bg-[#ccf303]', // Neon Lime
    primaryText: 'text-[#ccf303]',
    text: 'text-white',
    textMuted: 'text-zinc-400',
    border: 'border-white/10',
};

// --- Zones Database ---
const ZONES: Zone[] = [
    { id: 'Chest', name: 'Chest', count: '4 Exercises', color: 'bg-blue-500', image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=400' },
    { id: 'Back', name: 'Back', count: '3 Exercises', color: 'bg-purple-500', image: 'https://images.unsplash.com/photo-1603287681836-e60567a2d119?q=80&w=400' },
    { id: 'Legs', name: 'Legs', count: '4 Exercises', color: 'bg-orange-500', image: 'https://images.unsplash.com/photo-1434608519344-49d77a699ded?q=80&w=400' },
    { id: 'Arms', name: 'Arms', count: '2 Exercises', color: 'bg-red-500', image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=400' },
    { id: 'Shoulders', name: 'Shoulders', count: '2 Exercises', color: 'bg-indigo-500', image: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=400' },
    { id: 'Core', name: 'Core', count: '3 Exercises', color: 'bg-[#ccf303]', image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=400' },
    { id: 'Cardio', name: 'Cardio', count: '3 Exercises', color: 'bg-pink-500', image: 'https://images.unsplash.com/photo-1538805060504-6335d7aa1a72?q=80&w=400' },
];

// --- Meal Categories ---
const MEAL_CATEGORIES: MealCategory[] = [
    { id: 'Breakfast', name: 'Breakfast', image: 'https://images.unsplash.com/photo-1533089862017-5614ec87e27e?q=80&w=400', description: 'Start your day right' },
    { id: 'Lunch', name: 'Lunch', image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=400', description: 'Power through the day' },
    { id: 'Dinner', name: 'Dinner', image: 'https://images.unsplash.com/photo-1467003909585-2f8a7270028d?q=80&w=400', description: 'Recovery meals' },
    { id: 'Snack', name: 'Snacks', image: 'https://images.unsplash.com/photo-1599599810769-bcde5a8158fa?q=80&w=400', description: 'Healthy bites' },
];

const CHALLENGES: Challenge[] = [
    { id: 'plank30', title: '30-Day Plank Challenge', duration: '30 Days', participants: '12.5k', image: 'https://images.unsplash.com/photo-1566241440091-ec10de8db2e1?q=80&w=400', description: 'Strengthen your core with daily planks increasing in duration.', joined: false },
    { id: 'steps10k', title: '10k Steps Daily', duration: 'Ongoing', participants: '45k', image: 'https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?q=80&w=400', description: 'Walk your way to health. Hit 10,000 steps every single day.', joined: true },
    { id: 'sugarfree', title: 'Sugar Detox', duration: '14 Days', participants: '8.2k', image: 'https://images.unsplash.com/photo-1499946981954-e7f4b234d7fa?q=80&w=400', description: 'Cut out added sugars for 2 weeks and reset your palate.', joined: false },
];

const LEADERBOARD: LeaderboardUser[] = [
    { rank: 1, name: "Sarah Connor", points: 12500, avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100", trend: 'up' },
    { rank: 2, name: "Mike Ross", points: 11200, avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100", trend: 'same' },
    { rank: 3, name: "Jessica P.", points: 10850, avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100", trend: 'up' },
    { rank: 4, name: "You", points: 9450, avatar: "", trend: 'up' },
    { rank: 5, name: "John Doe", points: 9200, avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100", trend: 'down' },
];

const ACHIEVEMENTS = [
    { id: 'first_step', title: 'First Step', desc: 'Complete your first workout', icon: Footprints, color: 'text-blue-400', bg: 'bg-blue-400/10' },
    { id: 'on_fire', title: 'On Fire', desc: 'Reach a 3-day streak', icon: Flame, color: 'text-orange-500', bg: 'bg-orange-500/10' },
    { id: 'dedicated', title: 'Dedicated', desc: 'Complete 10 workouts', icon: Trophy, color: 'text-[#ccf303]', bg: 'bg-[#ccf303]/10' },
    { id: 'early_bird', title: 'Early Bird', desc: 'Workout before 8 AM', icon: Sun, color: 'text-yellow-400', bg: 'bg-yellow-400/10' },
];

// --- Mock Data ---

const PROGRAMS: Program[] = [
    { id: 'week', title: '7-Day Shred', duration: '1 Week', level: 'Intense', description: 'Quick fat loss program.', color: 'from-orange-500 to-red-600', type: 'workout' },
    { id: 'month', title: '30-Day Power', duration: '1 Month', level: 'Intermediate', description: 'Build strength foundation.', color: 'from-blue-500 to-cyan-400', type: 'workout' },
    { id: 'quarter', title: '90-Day Transformation', duration: '3 Months', level: 'Advanced', description: 'Complete body overhaul.', color: 'from-[#ccf303] to-lime-600', type: 'workout' },
];

// --- Helper Functions ---

const getTodayDateString = () => new Date().toISOString().split('T')[0];

const formatTime = (minutes: number) => {
    const h = Math.floor(minutes / 60);
    const m = minutes % 60;
    return h > 0 ? `${h}h ${m}m` : `${m}m`;
};

const getDaysInMonth = (year: number, month: number) => new Date(year, month + 1, 0).getDate();
const getFirstDayOfMonth = (year: number, month: number) => new Date(year, month, 1).getDay(); // 0 = Sun, 1 = Mon...

// --- Helper Components ---

const MetricCard = ({ icon: Icon, label, value, subtext, color }: { icon: any, label: string, value: string, subtext: string, color: string }) => (
    <div className={`${THEME.card} p-5 rounded-3xl border ${THEME.border} flex flex-col gap-3 relative overflow-hidden group ${THEME.cardHover} transition-all duration-300`}>
        {/* Ambient Glow */}
        <div className={`absolute -right-6 -top-6 w-32 h-32 rounded-full ${color} opacity-5 blur-3xl group-hover:opacity-10 transition-opacity`}></div>

        <div className="flex justify-between items-start z-10">
            <div className={`p-2.5 rounded-2xl bg-white/5 ${color.replace('bg-', 'text-')}`}>
                <Icon size={20} />
            </div>
        </div>
        <div className="z-10 mt-1">
            <h3 className="text-3xl font-bold text-white tracking-tighter">{value}</h3>
            <p className="text-sm text-zinc-400 font-medium">{label}</p>
        </div>
        <div className="text-xs text-zinc-500 font-medium flex items-center gap-1 z-10">
            <div className="bg-emerald-500/10 px-1.5 py-0.5 rounded text-emerald-500 flex items-center gap-1">
                <TrendingUp size={10} />
                <span>{subtext}</span>
            </div>
        </div>
    </div>
);

const Toast = ({ message, onClose }: { message: string, onClose: () => void }) => (
    <div className="fixed top-6 left-1/2 -translate-x-1/2 bg-zinc-800 text-white px-6 py-3 rounded-full shadow-2xl border border-zinc-700 flex items-center gap-3 z-[100] animate-fade-in cursor-pointer" onClick={onClose}>
        <CheckCircle2 size={18} className="text-[#ccf303]" />
        <span className="text-sm font-bold">{message}</span>
    </div>
);

// --- Chart Components ---

const ActivityChart = ({ logs }: { logs: WorkoutLog[] }) => {
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const today = new Date();
    const data = Array.from({ length: 7 }, (_, i) => {
        const d = new Date(today);
        d.setDate(d.getDate() - (6 - i));
        const dateStr = d.toISOString().split('T')[0];
        const dayLogs = logs.filter(l => l.date === dateStr);
        const totalMin = dayLogs.reduce((acc, l) => acc + l.duration, 0);
        return { day: days[d.getDay()], value: totalMin, date: dateStr };
    });

    const maxVal = Math.max(...data.map(d => d.value), 60);

    return (
        <div className="flex items-end justify-between h-32 gap-2 mt-4 px-2">
            {data.map((d, i) => (
                <div key={i} className="flex flex-col items-center gap-2 flex-1 group">
                    <div className="relative w-full flex justify-center h-24 items-end">
                        <div
                            className={`w-full max-w-[12px] sm:max-w-[20px] rounded-t-lg transition-all duration-1000 ${d.date === getTodayDateString() ? 'bg-[#ccf303]' : 'bg-zinc-800 group-hover:bg-zinc-700'}`}
                            style={{ height: `${Math.max((d.value / maxVal) * 100, 5)}%` }}
                        ></div>
                        {d.value > 0 && (
                            <div className="absolute -top-6 text-[10px] text-[#ccf303] opacity-0 group-hover:opacity-100 transition-opacity font-bold">
                                {d.value}m
                            </div>
                        )}
                    </div>
                    <span className={`text-[10px] font-medium ${d.date === getTodayDateString() ? 'text-white' : 'text-zinc-600'}`}>{d.day}</span>
                </div>
            ))}
        </div>
    );
};

const WeightChart = ({ data }: { data: { date: string, weight: number }[] }) => {
    const minW = Math.min(...data.map(d => d.weight)) - 1;
    const maxW = Math.max(...data.map(d => d.weight)) + 1;

    const width = 300;
    const height = 100;
    const points = data.map((d, i) => {
        const x = (i / (data.length - 1)) * width;
        const y = height - ((d.weight - minW) / (maxW - minW)) * height;
        return `${x},${y}`;
    }).join(' ');

    return (
        <div className="w-full overflow-hidden">
            <svg viewBox={`0 0 ${width} ${height + 30}`} className="w-full h-40 overflow-visible">
                <defs>
                    <linearGradient id="lineGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#ccf303" stopOpacity="0.5" />
                        <stop offset="100%" stopColor="#ccf303" stopOpacity="0" />
                    </linearGradient>
                </defs>
                <path d={`M0,${height} ${points} L${width},${height}`} fill="url(#lineGradient)" />
                <polyline fill="none" stroke="#ccf303" strokeWidth="3" points={points} strokeLinecap="round" strokeLinejoin="round" />
                {data.map((d, i) => {
                    const x = (i / (data.length - 1)) * width;
                    const y = height - ((d.weight - minW) / (maxW - minW)) * height;
                    return (
                        <g key={i}>
                            <circle cx={x} cy={y} r="4" fill="#09090b" stroke="#ccf303" strokeWidth="2" />
                            <text x={x} y={height + 20} textAnchor="middle" fill="#52525b" fontSize="10">{d.date}</text>
                            {i === data.length - 1 && (
                                <text x={x} y={y - 12} textAnchor="middle" fill="#fff" fontSize="12" fontWeight="bold">{d.weight}kg</text>
                            )}
                        </g>
                    )
                })}
            </svg>
        </div>
    )
}

// --- API Key Gate & Onboarding ---

const ApiKeyGate = ({ children }: { children?: React.ReactNode }) => {
    const [hasKey, setHasKey] = useState(false);
    const [checking, setChecking] = useState(true);
    const [onboardingStep, setOnboardingStep] = useState(0);

    useEffect(() => {
        const checkKey = async () => {
            // Check for Vite environment variable
            if (import.meta.env.VITE_API_KEY) {
                setHasKey(true);
                setChecking(false);
                return;
            }
            try {
                const w = window as any;
                if (w.aistudio && w.aistudio.hasSelectedApiKey) {
                    const selected = await w.aistudio.hasSelectedApiKey();
                    setHasKey(selected);
                }
            } catch (e) {
                console.error(e);
            } finally {
                setChecking(false);
            }
        };
        checkKey();
    }, []);

    const handleSelectKey = async () => {
        const w = window as any;
        if (w.aistudio && w.aistudio.openSelectKey) {
            await w.aistudio.openSelectKey();
            setHasKey(true);
        }
    };

    const nextStep = () => setOnboardingStep(prev => prev + 1);

    if (checking) return <div className="min-h-screen bg-black flex items-center justify-center text-white"><Loader2 className="animate-spin" size={32} /></div>;

    if (!hasKey) {
        const slides = [
            { icon: Bot, title: "Pulse AI", desc: "Your personal AI fitness and nutrition coach.", color: "text-[#ccf303]" },
            { icon: CalendarRange, title: "Smart Planning", desc: "Adaptive workout and meal plans.", color: "text-blue-400" },
            { icon: TrendingUp, title: "Track Progress", desc: "Visual insights for your journey.", color: "text-orange-400" }
        ];

        if (onboardingStep < slides.length) {
            const slide = slides[onboardingStep];
            return (
                <div className="min-h-screen bg-black flex flex-col justify-between p-8 relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-[#ccf303]/10 to-transparent blur-3xl pointer-events-none"></div>
                    <div className="flex justify-end pt-4"><button onClick={() => setOnboardingStep(slides.length)} className="text-zinc-500 text-sm">Skip</button></div>
                    <div className="flex-1 flex flex-col justify-center items-center text-center gap-6 animate-fade-in">
                        <div className="w-24 h-24 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center relative">
                            <div className={`absolute inset-0 opacity-20 blur-xl bg-current ${slide.color}`}></div>
                            <slide.icon size={48} className={slide.color} />
                        </div>
                        <div><h1 className="text-3xl font-bold text-white mb-3">{slide.title}</h1><p className="text-zinc-400 max-w-xs mx-auto">{slide.desc}</p></div>
                    </div>
                    <div className="flex flex-col gap-6 items-center">
                        <div className="flex gap-2">{slides.map((_, i) => (<div key={i} className={`h-1.5 rounded-full transition-all duration-300 ${i === onboardingStep ? `w-8 bg-[#ccf303]` : 'w-2 bg-zinc-800'}`}></div>))}</div>
                        <button onClick={nextStep} className="w-full py-4 bg-white text-black rounded-full font-bold text-lg hover:bg-zinc-200 transition-colors flex items-center justify-center gap-2">Next <ArrowRight size={20} /></button>
                    </div>
                </div>
            );
        }
        return (
            <div className="min-h-screen bg-black flex flex-col items-center justify-center p-6 text-center space-y-8 relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#ccf303]/20 via-black/50 to-black pointer-events-none"></div>
                <div className="relative z-10 flex flex-col items-center">
                    <div className="w-24 h-24 rounded-3xl bg-[#ccf303] flex items-center justify-center rotate-3 mb-6 shadow-[0_0_30px_rgba(204,243,3,0.3)]"><Zap size={48} className="text-black" /></div>
                    <h1 className="text-4xl font-bold text-white tracking-tight mb-3">Connect Pulse</h1>
                    <p className="text-zinc-400 max-w-xs mx-auto mb-8">Enable AI features by connecting your API key.</p>
                    <button onClick={handleSelectKey} className="bg-[#ccf303] text-black px-8 py-4 rounded-full font-bold text-lg hover:shadow-[0_0_20px_rgba(204,243,3,0.4)] hover:scale-105 transition-all flex items-center gap-2 w-full max-w-xs justify-center">Connect API Key <ArrowRight size={20} /></button>
                </div>
            </div>
        );
    }
    return <>{children}</>;
};

// --- Main Application ---

const App = () => {
    const [activeTab, setActiveTab] = useState<Tab>('dashboard');
    const [loading, setLoading] = useState(false);
    const [imageGenerating, setImageGenerating] = useState(false);
    const [toastMessage, setToastMessage] = useState<string | null>(null);

    // -- Data State --
    const [habits, setHabits] = useState<Habit[]>(() => {
        const saved = localStorage.getItem('fitpulse_habits');
        return saved ? JSON.parse(saved) : [
            { id: '1', title: 'Hydration', target: '3L', completed: false, icon: 'Droplets', color: 'text-cyan-400' },
            { id: '2', title: 'Running', target: '5km', completed: true, icon: 'Activity', color: 'text-orange-400' },
            { id: '3', title: 'Sleep', target: '8h', completed: false, icon: 'Moon', color: 'text-purple-400' },
        ];
    });

    const [workoutLogs, setWorkoutLogs] = useState<WorkoutLog[]>(() => {
        const saved = localStorage.getItem('fitpulse_logs');
        return saved ? JSON.parse(saved) : [];
    });

    const [dietLogs, setDietLogs] = useState<FoodLog[]>(() => {
        const saved = localStorage.getItem('fitpulse_diet_logs');
        return saved ? JSON.parse(saved) : [];
    });

    const [waterLogs, setWaterLogs] = useState<WaterLog[]>(() => {
        const saved = localStorage.getItem('fitpulse_water_logs');
        return saved ? JSON.parse(saved) : [];
    });

    const [waterGoal, setWaterGoal] = useState<number>(() => {
        const saved = localStorage.getItem('fitpulse_water_goal');
        return saved ? parseInt(saved) : 3000; // Default 3L (3000ml)
    });

    const [preferences, setPreferences] = useState<UserPreferences>(() => {
        const saved = localStorage.getItem('fitpulse_prefs');
        return saved ? JSON.parse(saved) : {
            diet: 'Balanced',
            goal: 'Get Fit',
            name: 'Alex',
            age: 25,
            gender: 'Male',
            height: '175',
            weight: '75',
            activityLevel: 'Moderately Active',
            unitSystem: 'Metric'
        };
    });

    const [scheduledWorkouts, setScheduledWorkouts] = useState<ScheduledWorkout[]>(() => {
        const saved = localStorage.getItem('fitpulse_schedule');
        return saved ? JSON.parse(saved) : [];
    });

    const [userPrograms, setUserPrograms] = useState<UserProgram[]>(() => {
        const saved = localStorage.getItem('fitpulse_programs');
        return saved ? JSON.parse(saved) : [];
    });

    const [userChallenges, setUserChallenges] = useState<Challenge[]>(() => {
        const saved = localStorage.getItem('fitpulse_challenges');
        return saved ? JSON.parse(saved) : CHALLENGES;
    });

    const [motivationImage, setMotivationImage] = useState<string | null>(() => localStorage.getItem('fitpulse_motivation_img'));
    const [dailyMood, setDailyMood] = useState<string | null>(null);

    const [dailyWorkout, setDailyWorkout] = useState<WorkoutPlan | null>(() => {
        const saved = localStorage.getItem('fitpulse_workout');
        return saved ? JSON.parse(saved) : null;
    });

    const [dailyMeal, setDailyMeal] = useState<MealPlan | null>(() => {
        const saved = localStorage.getItem('fitpulse_meal');
        return saved ? JSON.parse(saved) : null;
    });

    const [progressPhotos, setProgressPhotos] = useState<string[]>(() => {
        const saved = localStorage.getItem('fitpulse_photos');
        return saved ? JSON.parse(saved) : [
            "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=300&h=300&fit=crop",
            "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=300&h=300&fit=crop"
        ];
    });

    const [showShoppingList, setShowShoppingList] = useState(false);
    const [shoppingItems, setShoppingItems] = useState<{ name: string, checked: boolean }[]>([]);
    const photoInputRef = useRef<HTMLInputElement>(null);

    // -- Derived State --
    const todayLogs = workoutLogs.filter(log => log.date === getTodayDateString());
    const todayCalories = todayLogs.reduce((acc, log) => acc + log.calories, 0);
    const todayMinutes = todayLogs.reduce((acc, log) => acc + log.duration, 0);
    const todaySchedule = scheduledWorkouts.find(w => w.date === getTodayDateString());

    const todayDietLogs = dietLogs.filter(log => log.date === getTodayDateString());
    const todayCaloriesIn = todayDietLogs.reduce((acc, log) => acc + log.calories, 0);

    const todayWaterLogs = waterLogs.filter(log => log.date === getTodayDateString());
    const todayWaterIntake = todayWaterLogs.reduce((acc, log) => acc + log.amount, 0);
    const waterProgress = Math.min((todayWaterIntake / waterGoal) * 100, 100);

    // -- Effects --
    useEffect(() => localStorage.setItem('fitpulse_habits', JSON.stringify(habits)), [habits]);
    useEffect(() => localStorage.setItem('fitpulse_logs', JSON.stringify(workoutLogs)), [workoutLogs]);
    useEffect(() => localStorage.setItem('fitpulse_diet_logs', JSON.stringify(dietLogs)), [dietLogs]);
    useEffect(() => localStorage.setItem('fitpulse_water_logs', JSON.stringify(waterLogs)), [waterLogs]);
    useEffect(() => localStorage.setItem('fitpulse_water_goal', waterGoal.toString()), [waterGoal]);
    useEffect(() => localStorage.setItem('fitpulse_prefs', JSON.stringify(preferences)), [preferences]);
    useEffect(() => localStorage.setItem('fitpulse_schedule', JSON.stringify(scheduledWorkouts)), [scheduledWorkouts]);
    useEffect(() => localStorage.setItem('fitpulse_programs', JSON.stringify(userPrograms)), [userPrograms]);
    useEffect(() => localStorage.setItem('fitpulse_challenges', JSON.stringify(userChallenges)), [userChallenges]);
    useEffect(() => { if (motivationImage) localStorage.setItem('fitpulse_motivation_img', motivationImage) }, [motivationImage]);
    useEffect(() => { if (dailyWorkout) localStorage.setItem('fitpulse_workout', JSON.stringify(dailyWorkout)) }, [dailyWorkout]);
    useEffect(() => { if (dailyMeal) localStorage.setItem('fitpulse_meal', JSON.stringify(dailyMeal)) }, [dailyMeal]);
    useEffect(() => localStorage.setItem('fitpulse_photos', JSON.stringify(progressPhotos)), [progressPhotos]);

    useEffect(() => {
        if (toastMessage) {
            const timer = setTimeout(() => setToastMessage(null), 3000);
            return () => clearTimeout(timer);
        }
    }, [toastMessage]);

    // -- Modals & Calendar State --
    const [showAddHabit, setShowAddHabit] = useState(false);
    const [showLogWorkout, setShowLogWorkout] = useState(false);
    const [showSettings, setShowSettings] = useState(false);
    const [showWaterTracker, setShowWaterTracker] = useState(false);
    const [showWorkoutDetails, setShowWorkoutDetails] = useState(false);
    const [selectedProgram, setSelectedProgram] = useState<Program | null>(null);
    const [programDetails, setProgramDetails] = useState<string | null>(null);
    const [calendarDate, setCalendarDate] = useState(new Date());
    const [selectedDate, setSelectedDate] = useState<string | null>(getTodayDateString());

    // -- Programs Tab State --
    const [programsTab, setProgramsTab] = useState<'my_plans' | 'browse' | 'challenges'>('my_plans');
    const [browsingMuscle, setBrowsingMuscle] = useState<string | null>(null);
    const [showAllZones, setShowAllZones] = useState(false);

    // -- Diet Tab State --
    const [dietTab, setDietTab] = useState<'my_diet' | 'browse_diets'>('my_diet');
    const [showFoodPicker, setShowFoodPicker] = useState(false);
    const [logMealType, setLogMealType] = useState<'Breakfast' | 'Lunch' | 'Dinner' | 'Snack'>('Breakfast');
    const [foodSearch, setFoodSearch] = useState('');
    const [customFoodForm, setCustomFoodForm] = useState({ name: '', calories: '', protein: '' });

    // -- Unified Program Creator State --
    const [showProgramCreator, setShowProgramCreator] = useState(false);
    const [creatorType, setCreatorType] = useState<'WORKOUT' | 'DIET'>('WORKOUT'); // Track what we are creating
    const [creatorTypeLocked, setCreatorTypeLocked] = useState(false); // To restrict user from changing type (e.g. from Nutrition tab)
    const [creatorMode, setCreatorMode] = useState<'AI' | 'MANUAL' | null>(null);
    const [creatorStep, setCreatorStep] = useState(1); // 1: Stats/Config, 2: Build (Manual Only)
    const [creatorConfig, setCreatorConfig] = useState({
        frequency: 4,
        duration: 1,
        startDate: getTodayDateString(),
        height: preferences.height || '',
        weight: preferences.weight || ''
    });
    const [manualRoutines, setManualRoutines] = useState<{ title: string, exercises: string[] }[]>([]);
    const [currentRoutineIndex, setCurrentRoutineIndex] = useState(0);

    // -- Exercise Picker State --
    const [showExercisePicker, setShowExercisePicker] = useState(false);
    const [exerciseSearch, setExerciseSearch] = useState('');
    const [onExerciseSelect, setOnExerciseSelect] = useState<(ex: string) => void>(() => { });

    // -- Manual Single Workout State --
    const [showManualModal, setShowManualModal] = useState(false);
    const [manualForm, setManualForm] = useState({ title: '', focus: '', exercises: [] as string[] });

    // Inputs
    const [newHabitName, setNewHabitName] = useState('');
    const [newHabitTarget, setNewHabitTarget] = useState('');
    const [logActivity, setLogActivity] = useState('');
    const [logDuration, setLogDuration] = useState('');
    const [logCalories, setLogCalories] = useState('');

    // -- Chat --
    const [chatInput, setChatInput] = useState('');
    const [chatHistory, setChatHistory] = useState<ChatMessage[]>([
        { role: 'model', text: "Ready to crush it? Ask me for a plan or visualize your goals!" }
    ]);
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const [userAvatar, setUserAvatar] = useState<string | null>(() => localStorage.getItem('fitpulse_avatar'));
    const [isRecording, setIsRecording] = useState(false);
    const [uploadedImage, setUploadedImage] = useState<string | null>(null);
    const mediaRecorderRef = useRef<MediaRecorder | null>(null);
    const audioChunksRef = useRef<Blob[]>([]);
    const fileInputRef = useRef<HTMLInputElement>(null);

    // -- Zone & Exercise Details State --
    const [selectedZone, setSelectedZone] = useState<Zone | null>(null);
    const [viewingExercise, setViewingExercise] = useState<string | null>(null);
    const [exerciseInfoCache, setExerciseInfoCache] = useState<Record<string, any>>({});
    const [infoLoading, setInfoLoading] = useState(false);

    // -- Meal & Dish State --
    const [selectedMealCategory, setSelectedMealCategory] = useState<MealCategory | null>(null);
    const [selectedDish, setSelectedDish] = useState<Dish | null>(null);

    // -- Active Workout Session State --
    const [activeSession, setActiveSession] = useState<{ workout: ScheduledWorkout, elapsed: number } | null>(null);
    const [sessionChecks, setSessionChecks] = useState<Set<string>>(new Set());
    const [currentExerciseIndex, setCurrentExerciseIndex] = useState<number>(0);
    const [restTimer, setRestTimer] = useState<number>(0);
    const [isResting, setIsResting] = useState<boolean>(false);
    const [exerciseSets, setExerciseSets] = useState<Record<string, { reps: number, weight: number }[]>>({});

    useEffect(() => { messagesEndRef.current?.scrollIntoView({ behavior: "smooth" }) }, [chatHistory, activeTab]);

    // Session Timer Effect
    useEffect(() => {
        let interval: any;
        if (activeSession) {
            interval = setInterval(() => {
                setActiveSession(prev => prev ? { ...prev, elapsed: prev.elapsed + 1 } : null);
            }, 1000);
        }
        return () => clearInterval(interval);
    }, [activeSession !== null]);

    // Rest Timer Effect
    useEffect(() => {
        let interval: any;
        if (isResting && restTimer > 0) {
            interval = setInterval(() => {
                setRestTimer(prev => {
                    if (prev <= 1) {
                        setIsResting(false);
                        return 0;
                    }
                    return prev - 1;
                });
            }, 1000);
        }
        return () => clearInterval(interval);
    }, [isResting, restTimer]);

    // --- Actions ---

    const triggerToast = (msg: string) => setToastMessage(msg);

    const toggleHabit = (id: string) => setHabits(habits.map(h => h.id === id ? { ...h, completed: !h.completed } : h));
    const deleteHabit = (id: string, e: React.MouseEvent) => { e.stopPropagation(); setHabits(habits.filter(h => h.id !== id)); };

    const addNewHabit = () => {
        if (!newHabitName) return;
        setHabits([...habits, { id: Date.now().toString(), title: newHabitName, target: newHabitTarget || 'Daily', completed: false, icon: 'Activity', color: 'text-lime-400' }]);
        setNewHabitName(''); setNewHabitTarget(''); setShowAddHabit(false);
        triggerToast("Habit added successfully!");
    };

    const logNewWorkout = () => {
        if (!logActivity || !logDuration) return;
        const duration = parseInt(logDuration);
        setWorkoutLogs([...workoutLogs, { id: Date.now().toString(), activity: logActivity, duration, calories: logCalories ? parseInt(logCalories) : duration * 6, date: getTodayDateString() }]);
        setLogActivity(''); setLogDuration(''); setLogCalories(''); setShowLogWorkout(false);
        triggerToast("Workout logged!");
    };

    const addFoodLog = (food: FoodItem) => {
        const newLog: FoodLog = {
            id: Date.now().toString(),
            date: getTodayDateString(),
            mealType: logMealType,
            name: food.name,
            calories: food.calories,
            protein: food.protein
        };
        setDietLogs([...dietLogs, newLog]);
        setShowFoodPicker(false);
        triggerToast("Meal logged!");
    };

    const addCustomFoodLog = () => {
        if (!customFoodForm.name || !customFoodForm.calories) return;
        const newLog: FoodLog = {
            id: Date.now().toString(),
            date: getTodayDateString(),
            mealType: logMealType,
            name: customFoodForm.name,
            calories: parseInt(customFoodForm.calories),
            protein: customFoodForm.protein + (customFoodForm.protein.includes('g') ? '' : 'g')
        };
        setDietLogs([...dietLogs, newLog]);
        setCustomFoodForm({ name: '', calories: '', protein: '' });
        setShowFoodPicker(false);
        triggerToast("Meal logged!");
    };

    const deleteFoodLog = (id: string) => {
        setDietLogs(dietLogs.filter(log => log.id !== id));
    };

    const addWater = (amount: number) => {
        const newLog: WaterLog = {
            id: Date.now().toString(),
            date: getTodayDateString(),
            amount,
            time: new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' })
        };
        setWaterLogs([...waterLogs, newLog]);
    };

    const deleteWaterLog = (id: string) => {
        setWaterLogs(waterLogs.filter(log => log.id !== id));
    };

    const updateWaterGoal = (newGoal: number) => {
        setWaterGoal(newGoal);
        triggerToast("Goal updated!");
    };

    const openExerciseDetail = (name: string) => {
        setViewingExercise(name);
        if (!exerciseInfoCache[name]) fetchExerciseDetails(name);
    };

    const startWorkoutSession = (workout: ScheduledWorkout) => {
        setActiveSession({ workout, elapsed: 0 });
        setSessionChecks(new Set());
        setCurrentExerciseIndex(0);
        setExerciseSets({});
        setIsResting(false);
        setRestTimer(0);
    };

    const toggleSessionCheck = (exName: string) => {
        const newSet = new Set(sessionChecks);
        if (newSet.has(exName)) newSet.delete(exName);
        else newSet.add(exName);
        setSessionChecks(newSet);
    };

    const addSet = (exerciseName: string, reps: number, weight: number) => {
        setExerciseSets(prev => ({
            ...prev,
            [exerciseName]: [...(prev[exerciseName] || []), { reps, weight }]
        }));
    };

    const startRestTimer = (seconds: number) => {
        setRestTimer(seconds);
        setIsResting(true);
    };

    const finishSession = () => {
        if (!activeSession) return;

        const durationMin = Math.ceil(activeSession.elapsed / 60);
        const calories = durationMin * 7; // Approx

        // Log it
        setWorkoutLogs([...workoutLogs, {
            id: Date.now().toString(),
            activity: activeSession.workout.title,
            duration: durationMin,
            calories: calories,
            date: getTodayDateString()
        }]);

        // Mark scheduled as complete
        const updated = scheduledWorkouts.map(w => {
            if (w.date === activeSession.workout.date && w.title === activeSession.workout.title) {
                return { ...w, completed: true };
            }
            return w;
        });
        setScheduledWorkouts(updated);
        setActiveSession(null);
        setCurrentExerciseIndex(0);
        setExerciseSets({});
        setIsResting(false);
        setRestTimer(0);
        triggerToast("Workout finished! Great job!");
    };

    const updatePreference = (key: keyof UserPreferences, value: string) => {
        setPreferences(prev => ({ ...prev, [key]: value }));
    };

    const changeMonth = (offset: number) => {
        const newDate = new Date(calendarDate);
        newDate.setMonth(newDate.getMonth() + offset);
        setCalendarDate(newDate);
    };

    const calculateStreak = () => {
        if (workoutLogs.length === 0) return 0;
        const uniqueDates = Array.from(new Set(workoutLogs.map(l => l.date))).sort().reverse();
        const today = getTodayDateString();

        let streak = 0;
        let checkDate = new Date();

        // If we haven't worked out today, we can check starting from yesterday to keep streak alive
        if (!uniqueDates.includes(today)) {
            checkDate.setDate(checkDate.getDate() - 1);
        }

        while (true) {
            const dateStr = checkDate.toISOString().split('T')[0];
            if (uniqueDates.includes(dateStr)) {
                streak++;
                checkDate.setDate(checkDate.getDate() - 1);
            } else {
                break;
            }
        }
        return streak;
    };

    const toggleChallenge = (id: string) => {
        const updated = userChallenges.map(c => c.id === id ? { ...c, joined: !c.joined } : c);
        setUserChallenges(updated);
        const joined = updated.find(c => c.id === id)?.joined;
        triggerToast(joined ? "Challenge Joined!" : "Challenge Left");
    };

    const handleProfilePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onloadend = () => {
            setProgressPhotos([reader.result as string, ...progressPhotos]);
            triggerToast("Progress photo added!");
        };
        reader.readAsDataURL(file);
    };

    const openShoppingList = async () => {
        setShowShoppingList(true);
        if (shoppingItems.length === 0) {
            setLoading(true);
            try {
                // Mock items or AI gen
                const ai = new GoogleGenAI({ apiKey: import.meta.env.VITE_API_KEY });
                const prompt = `Generate a healthy shopping list of 10 items for a ${preferences.diet} diet aimed at ${preferences.goal}. Return JSON array of strings.`;
                const resp = await ai.models.generateContent({
                    model: 'gemini-2.5-flash',
                    contents: [{ parts: [{ text: prompt }] }],
                    config: { responseMimeType: "application/json" }
                });
                const items = JSON.parse(resp.text || '[]');
                setShoppingItems(items.map((i: string) => ({ name: i, checked: false })));
            } catch (e) {
                setShoppingItems([
                    { name: "Chicken Breast", checked: false },
                    { name: "Brown Rice", checked: false },
                    { name: "Broccoli", checked: false },
                    { name: "Almonds", checked: false },
                    { name: "Greek Yogurt", checked: false }
                ]);
            }
            setLoading(false);
        }
    }

    const toggleShoppingItem = (idx: number) => {
        const newItems = [...shoppingItems];
        newItems[idx].checked = !newItems[idx].checked;
        setShoppingItems(newItems);
    }

    // Mock data for weight chart
    const weightHistory = [
        { date: 'Week 1', weight: parseFloat(preferences.weight || '75') + 1.5 },
        { date: 'Week 2', weight: parseFloat(preferences.weight || '75') + 0.8 },
        { date: 'Week 3', weight: parseFloat(preferences.weight || '75') + 0.2 },
        { date: 'Current', weight: parseFloat(preferences.weight || '75') }
    ];

    // --- Modal Management ---

    const openProgramCreator = (type: 'WORKOUT' | 'DIET' = 'WORKOUT', locked = false) => {
        setCreatorType(type);
        setCreatorMode(null);
        setCreatorTypeLocked(locked);
        setCreatorStep(1);
        setCreatorConfig({
            ...creatorConfig,
            height: preferences.height || '',
            weight: preferences.weight || ''
        });
        setShowProgramCreator(true);
    };

    const handleStartManualBuild = () => {
        // Initialize routines based on frequency
        const routines = Array(creatorConfig.frequency).fill(null).map((_, i) => ({
            title: `Day ${i + 1} Workout`,
            exercises: []
        }));
        setManualRoutines(routines);
        setCreatorStep(2);
    };

    const openExercisePicker = (callback: (ex: string) => void) => {
        setOnExerciseSelect(() => callback);
        setExerciseSearch('');
        setShowExercisePicker(true);
    };

    const openManualWorkoutModal = (existingWorkout?: ScheduledWorkout) => {
        if (existingWorkout) {
            // Deep copy to prevent mutating state directly during edit
            setManualForm({
                title: existingWorkout.title,
                focus: existingWorkout.focus,
                exercises: [...existingWorkout.exercises]
            });
        } else {
            setManualForm({ title: '', focus: 'Full Body', exercises: [] });
        }
        setShowManualModal(true);
    };

    const saveManualWorkout = () => {
        if (!selectedDate || !manualForm.title) return;

        const newWorkout: ScheduledWorkout = {
            date: selectedDate,
            title: manualForm.title,
            focus: manualForm.focus,
            exercises: manualForm.exercises,
            completed: false,
            // If editing existing, keep programId, otherwise undefined
            programId: scheduledWorkouts.find(w => w.date === selectedDate)?.programId
        };

        const filtered = scheduledWorkouts.filter(w => w.date !== selectedDate);
        setScheduledWorkouts([...filtered, newWorkout]);
        setShowManualModal(false);
        triggerToast("Workout saved!");
    };

    const deleteWorkout = () => {
        if (!selectedDate) return;
        const filtered = scheduledWorkouts.filter(w => w.date !== selectedDate);
        setScheduledWorkouts(filtered);
        triggerToast("Workout removed.");
    };

    const deleteProgram = (programId: string) => {
        // Delete program record
        setUserPrograms(prev => prev.filter(p => p.id !== programId));
        // Delete associated workouts
        setScheduledWorkouts(prev => prev.filter(w => w.programId !== programId));
        triggerToast("Program deleted.");
    };

    const openFoodPicker = (mealType: 'Breakfast' | 'Lunch' | 'Dinner' | 'Snack') => {
        setLogMealType(mealType);
        setFoodSearch('');
        setShowFoodPicker(true);
    };

    // --- AI Generations ---

    const generateImage = async (prompt: string, aspectRatio: "1:1" | "16:9" = "1:1"): Promise<string | null> => {
        try {
            const ai = new GoogleGenAI({ apiKey: import.meta.env.VITE_API_KEY });
            const response = await ai.models.generateContent({
                model: 'gemini-3-pro-image-preview',
                contents: { parts: [{ text: prompt }] },
                config: { imageConfig: { aspectRatio, imageSize: "1K" } }
            });
            for (const part of response.candidates?.[0]?.content?.parts || []) {
                if (part.inlineData) return `data:image/png;base64,${part.inlineData.data}`;
            }
        } catch (e) { console.error(e); }
        return null;
    };

    const fetchExerciseDetails = async (exerciseName: string) => {
        setInfoLoading(true);
        try {
            const ai = new GoogleGenAI({ apiKey: import.meta.env.VITE_API_KEY });
            const textPromise = ai.models.generateContent({
                model: 'gemini-2.5-flash',
                contents: [{ parts: [{ text: `Provide a comprehensive guide for the exercise '${exerciseName}'. Return JSON with keys: description, difficulty, targetMuscles (array), steps (array), tips (array), commonMistakes (array), videoSearchQuery (a YouTube search query string).` }] }],
                config: { responseMimeType: "application/json" }
            });
            const imagePromise = generateImage(`Fitness illustration of ${exerciseName}, dark background, neon lighting, anatomical focus, high quality 4k`, "16:9");
            const [textResp, imageUrl] = await Promise.all([textPromise, imagePromise]);
            const details = JSON.parse(textResp.text || '{}');
            setExerciseInfoCache(prev => ({ ...prev, [exerciseName]: { ...details, image: imageUrl } }));
        } catch (e) { console.error(e); }
        setInfoLoading(false);
    };

    const generateMealSuggestion = async () => {
        setLoading(true);
        try {
            const ai = new GoogleGenAI({ apiKey: import.meta.env.VITE_API_KEY });
            const textResp = await ai.models.generateContent({
                model: 'gemini-2.5-flash',
                contents: [{ parts: [{ text: `Suggest a ${preferences.diet} meal for goal: ${preferences.goal}. Return ONLY JSON with keys: name, calories, protein, shortDescription.` }] }],
                config: { responseMimeType: "application/json" }
            });
            const mealData = JSON.parse(textResp.text || '{}');

            if (mealData.name) {
                const img = await generateImage(`Professional food photography of ${mealData.name}, ${preferences.diet} style, high quality, 4k, cinematic lighting`, "16:9");
                setDailyMeal({
                    name: mealData.name,
                    calories: mealData.calories,
                    protein: mealData.protein,
                    image: img,
                    recipe: mealData.shortDescription
                });
            }
        } catch (e) { console.error(e); }
        setLoading(false);
    };

    const generateDailyWorkout = async () => {
        setImageGenerating(true);
        try {
            const ai = new GoogleGenAI({ apiKey: import.meta.env.VITE_API_KEY });
            const textResp = await ai.models.generateContent({
                model: 'gemini-2.5-flash',
                contents: [{ parts: [{ text: `Create a workout plan for goal: ${preferences.goal}. Return ONLY JSON with keys: title, duration (e.g. 45m), exercises (array of objects with name, reps).` }] }],
                config: { responseMimeType: "application/json" }
            });
            const planData = JSON.parse(textResp.text || '{}');

            if (planData.title) {
                const img = await generateImage(`Cinematic shot of a fitness athlete doing ${planData.title} in a futuristic gym, neon lighting, ${preferences.goal} vibe, highly detailed`, "16:9");
                setDailyWorkout({
                    title: planData.title,
                    duration: planData.duration,
                    exercises: planData.exercises || [],
                    image: img
                });
                setShowWorkoutDetails(true);
            }
        } catch (e) { console.error(e); }
        setImageGenerating(false);
    };

    const generateProgramDetails = async (program: Program) => {
        setSelectedProgram(program);
        setProgramDetails(null);
        setLoading(true);
        try {
            const ai = new GoogleGenAI({ apiKey: import.meta.env.VITE_API_KEY });
            const prompt = program.type === 'diet'
                ? `Create a summary meal plan for a ${program.duration} ${program.title} diet (${program.level}). Format as a neat daily breakdown example.`
                : `Create a high-level summary schedule for a ${program.duration} ${program.title} fitness program. Format as a neat list of weeks or days.`;

            const resp = await ai.models.generateContent({
                model: 'gemini-2.5-flash',
                contents: [{ parts: [{ text: prompt }] }]
            });
            if (resp.text) setProgramDetails(resp.text);
        } catch (e) { console.error(e); }
        setLoading(false);
    };

    const createFullScheduleAI = async () => {
        setLoading(true);
        // Save stats
        setPreferences(prev => ({ ...prev, height: creatorConfig.height, weight: creatorConfig.weight }));

        const programId = `prog_ai_${Date.now()}`;
        const endDate = new Date(creatorConfig.startDate);
        endDate.setMonth(endDate.getMonth() + creatorConfig.duration);

        try {
            const ai = new GoogleGenAI({ apiKey: import.meta.env.VITE_API_KEY });

            if (creatorType === 'WORKOUT') {
                const prompt = `
                 Create a full workout schedule.
                 Goal: ${preferences.goal}.
                 Stats: Height ${creatorConfig.height}cm, Weight ${creatorConfig.weight}kg.
                 Frequency: ${creatorConfig.frequency} days per week.
                 Duration: ${creatorConfig.duration} months.
                 Start Date: ${creatorConfig.startDate}.
                 
                 Return ONLY a JSON Array of objects with this structure:
                 [
                   {
                     "date": "YYYY-MM-DD",
                     "title": "Chest & Triceps", 
                     "focus": "Upper Body",
                     "exercises": ["Bench Press 3x10", "Cable Flyes 3x12"]
                   }
                 ]
                 Return at least ${creatorConfig.frequency * 4} entries.
              `;

                const response = await ai.models.generateContent({
                    model: 'gemini-2.5-flash',
                    contents: [{ parts: [{ text: prompt }] }],
                    config: { responseMimeType: "application/json" }
                });

                const newWorkouts = JSON.parse(response.text || '[]');
                const workoutsWithId = newWorkouts.map((w: any) => ({ ...w, completed: false, programId: programId }));

                const newProgram: UserProgram = {
                    id: programId,
                    title: `AI Coach: ${preferences.goal}`,
                    startDate: creatorConfig.startDate,
                    endDate: endDate.toISOString().split('T')[0],
                    frequency: creatorConfig.frequency,
                    status: 'active',
                    type: 'AI',
                    category: 'WORKOUT'
                };

                // Archive currently active programs of same category
                const updatedPrograms = userPrograms.map(p => (p.status === 'active' && (!p.category || p.category === 'WORKOUT')) ? { ...p, status: 'archived' } : p) as UserProgram[];
                setUserPrograms([...updatedPrograms, newProgram]);

                const existingFiltered = scheduledWorkouts.filter(w => !workoutsWithId.some((nw: ScheduledWorkout) => nw.date === w.date));
                setScheduledWorkouts([...existingFiltered, ...workoutsWithId]);
                setActiveTab('schedule');

            } else {
                // DIET GENERATION
                const prompt = `
                 Create a comprehensive weekly diet plan.
                 Diet Type: ${preferences.diet}.
                 Goal: ${preferences.goal}.
                 Stats: ${creatorConfig.weight}kg.
                 Duration: ${creatorConfig.duration} months.
                 
                 Return ONLY a JSON Array of 7 objects (one for each day of the week) with this structure:
                 [
                   {
                     "day": 1,
                     "meals": [
                        { "type": "Breakfast", "name": "Oatmeal...", "calories": 400, "protein": "15g", "completed": false },
                        { "type": "Lunch", "name": "Chicken Salad...", "calories": 600, "protein": "40g", "completed": false },
                        { "type": "Dinner", "name": "Salmon...", "calories": 700, "protein": "35g", "completed": false },
                        { "type": "Snack", "name": "Nuts...", "calories": 200, "protein": "5g", "completed": false }
                     ]
                   }
                 ]
              `;

                const response = await ai.models.generateContent({
                    model: 'gemini-2.5-flash',
                    contents: [{ parts: [{ text: prompt }] }],
                    config: { responseMimeType: "application/json" }
                });

                const dietPlan = JSON.parse(response.text || '[]');

                const newProgram: UserProgram = {
                    id: programId,
                    title: `AI Diet: ${preferences.diet}`,
                    startDate: creatorConfig.startDate,
                    endDate: endDate.toISOString().split('T')[0],
                    status: 'active',
                    type: 'AI',
                    category: 'DIET',
                    dietSchedule: dietPlan
                };

                const updatedPrograms = userPrograms.map(p => (p.status === 'active' && p.category === 'DIET') ? { ...p, status: 'archived' } : p) as UserProgram[];
                setUserPrograms([...updatedPrograms, newProgram]);
                setActiveTab('diet');
                setDietTab('my_diet');
            }

            setShowProgramCreator(false);
            triggerToast("AI Program Created!");
        } catch (e) {
            console.error(e);
            triggerToast("Failed to generate program.");
        }
        setLoading(false);
    };

    const createManualProgramSchedule = () => {
        setLoading(true);
        const programId = `prog_man_${Date.now()}`;
        const startDate = new Date(creatorConfig.startDate);
        const totalWeeks = creatorConfig.duration * 4;

        const endDate = new Date(startDate);
        endDate.setMonth(endDate.getMonth() + creatorConfig.duration);

        const newProgram: UserProgram = {
            id: programId,
            title: `Custom Split: ${creatorConfig.frequency} Day`,
            startDate: creatorConfig.startDate,
            endDate: endDate.toISOString().split('T')[0],
            frequency: creatorConfig.frequency,
            status: 'active',
            type: 'MANUAL',
            category: 'WORKOUT'
        };

        const workouts: ScheduledWorkout[] = [];

        for (let w = 0; w < totalWeeks; w++) {
            for (let d = 0; d < creatorConfig.frequency; d++) {
                const routine = manualRoutines[d % manualRoutines.length];
                const workoutDate = new Date(startDate);
                workoutDate.setDate(startDate.getDate() + (w * 7) + d);

                if (routine.exercises.length > 0) {
                    workouts.push({
                        date: workoutDate.toISOString().split('T')[0],
                        title: routine.title,
                        focus: 'Custom Split',
                        exercises: routine.exercises,
                        completed: false,
                        programId: programId
                    });
                }
            }
        }

        const updatedPrograms = userPrograms.map(p => (p.status === 'active' && (!p.category || p.category === 'WORKOUT')) ? { ...p, status: 'archived' } : p) as UserProgram[];
        setUserPrograms([...updatedPrograms, newProgram]);

        const newDates = new Set(workouts.map(w => w.date));
        const existingFiltered = scheduledWorkouts.filter(w => !newDates.has(w.date));
        setScheduledWorkouts([...existingFiltered, ...workouts]);

        setShowProgramCreator(false);
        setLoading(false);
        setActiveTab('schedule');
        triggerToast("Manual Program Created!");
    };

    const generateMotivationPoster = async () => {
        setImageGenerating(true);
        const img = await generateImage(`Minimalist dark fitness motivational typography poster, text regarding '${preferences.goal}', neon green lighting, gym aesthetic, 3d render`, "16:9");
        if (img) setMotivationImage(img);
        setImageGenerating(false);
    };

    const handleChat = async () => {
        if (!chatInput.trim()) return;
        const msg = chatInput; setChatInput('');
        setChatHistory(prev => [...prev, { role: 'user', text: msg }]);
        setLoading(true);
        try {
            const ai = new GoogleGenAI({ apiKey: import.meta.env.VITE_API_KEY });
            const resp = await ai.models.generateContent({
                model: 'gemini-2.5-flash',
                contents: [{ role: 'user', parts: [{ text: `You are Pulse. User Diet: ${preferences.diet}, Goal: ${preferences.goal}. Answer briefly. User: ${msg}` }] }]
            });
            if (resp.text) setChatHistory(prev => [...prev, { role: 'model', text: resp.text }]);
        } catch (e) { console.error(e); }
        setLoading(false);
    };

    const handleCameraGen = async () => {
        if (!chatInput.trim()) return;
        const prompt = chatInput; setChatInput('');
        setChatHistory(prev => [...prev, { role: 'user', text: `Imagine: ${prompt}` }]);
        setImageGenerating(true);
        const img = await generateImage(prompt, "1:1");
        if (img) setChatHistory(prev => [...prev, { role: 'model', image: img, isImage: true }]);
        else setChatHistory(prev => [...prev, { role: 'model', text: "Failed to generate image." }]);
        setImageGenerating(false);
    };

    const startVoiceRecording = async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            const mediaRecorder = new MediaRecorder(stream);
            mediaRecorderRef.current = mediaRecorder;
            audioChunksRef.current = [];

            mediaRecorder.ondataavailable = (event) => {
                if (event.data.size > 0) {
                    audioChunksRef.current.push(event.data);
                }
            };

            mediaRecorder.onstop = async () => {
                const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
                stream.getTracks().forEach(track => track.stop());
                await transcribeAudio(audioBlob);
            };

            mediaRecorder.start();
            setIsRecording(true);
        } catch (e) {
            console.error('Microphone access denied:', e);
            alert('Microphone access is required for voice input.');
        }
    };

    const stopVoiceRecording = () => {
        if (mediaRecorderRef.current && isRecording) {
            mediaRecorderRef.current.stop();
            setIsRecording(false);
        }
    };

    const transcribeAudio = async (audioBlob: Blob) => {
        setLoading(true);
        try {
            const reader = new FileReader();
            reader.readAsDataURL(audioBlob);
            reader.onloadend = async () => {
                const base64Audio = (reader.result as string).split(',')[1];

                const ai = new GoogleGenAI({ apiKey: import.meta.env.VITE_API_KEY });
                const resp = await ai.models.generateContent({
                    model: 'gemini-2.5-flash',
                    contents: [{
                        parts: [
                            { inlineData: { mimeType: 'audio/webm', data: base64Audio } },
                            { text: 'Transcribe this audio and then respond as Pulse AI, a fitness coach. Keep it brief and motivational.' }
                        ]
                    }]
                });

                if (resp.text) {
                    setChatHistory(prev => [...prev,
                    { role: 'user', text: '🎤 Voice message' },
                    { role: 'model', text: resp.text }
                    ]);
                }
            };
        } catch (e) {
            console.error('Transcription failed:', e);
            setChatHistory(prev => [...prev, { role: 'model', text: 'Sorry, I could not process the audio.' }]);
        }
        setLoading(false);
    };

    const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onloadend = () => {
            const base64 = reader.result as string;
            setUploadedImage(base64);
        };
        reader.readAsDataURL(file);
    };

    const sendImageWithPrompt = async () => {
        if (!uploadedImage) return;

        const prompt = chatInput.trim() || "Analyze this image in the context of fitness and health. What do you see?";
        setChatInput('');

        setChatHistory(prev => [...prev, {
            role: 'user',
            text: prompt,
            image: uploadedImage,
            isImage: true
        }]);

        setLoading(true);
        try {
            const base64Data = uploadedImage.split(',')[1];
            const mimeType = uploadedImage.split(';')[0].split(':')[1];

            const ai = new GoogleGenAI({ apiKey: import.meta.env.VITE_API_KEY });
            const resp = await ai.models.generateContent({
                model: 'gemini-2.5-flash',
                contents: [{
                    parts: [
                        { inlineData: { mimeType, data: base64Data } },
                        { text: `You are Pulse AI, a fitness coach. User Diet: ${preferences.diet}, Goal: ${preferences.goal}. ${prompt}` }
                    ]
                }]
            });

            if (resp.text) {
                setChatHistory(prev => [...prev, { role: 'model', text: resp.text }]);
            }
        } catch (e) {
            console.error('Image analysis failed:', e);
            setChatHistory(prev => [...prev, { role: 'model', text: 'Sorry, I could not analyze the image.' }]);
        }

        setUploadedImage(null);
        setLoading(false);
    };

    const generateAvatar = async () => {
        setLoading(true);
        const img = await generateImage("Futuristic 3d avatar of a fitness cyborg, sleek, neon lime accents, portrait, dark background");
        if (img) { setUserAvatar(img); localStorage.setItem('fitpulse_avatar', img); }
        setLoading(false);
    };

    // --- Sub-Render Functions for Programs Tab ---

    const renderMuscleBrowser = () => {
        if (browsingMuscle) {
            return (
                <div className="animate-fade-in space-y-4">
                    <div className="flex items-center gap-2 mb-4">
                        <button onClick={() => setBrowsingMuscle(null)} className="p-2 rounded-full bg-zinc-800 text-white hover:bg-zinc-700">
                            <ChevronLeft size={20} />
                        </button>
                        <h3 className="text-xl font-bold text-white">{browsingMuscle}</h3>
                    </div>

                    <div className="bg-black border border-zinc-800 rounded-xl flex items-center px-3 py-2.5 mb-4 sticky top-0 z-10 shadow-lg">
                        <Search size={16} className="text-zinc-500 mr-2" />
                        <input
                            value={exerciseSearch}
                            onChange={e => setExerciseSearch(e.target.value)}
                            placeholder={`Search ${browsingMuscle} exercises...`}
                            className="bg-transparent w-full text-white text-sm outline-none placeholder:text-zinc-600"
                        />
                    </div>

                    <div className="space-y-3">
                        {EXERCISE_DB.filter(ex =>
                            (ex.target === browsingMuscle || ex.muscle === browsingMuscle) &&
                            ex.name.toLowerCase().includes(exerciseSearch.toLowerCase())
                        ).map(ex => (
                            <div key={ex.id} className="bg-zinc-900 border border-zinc-800 p-4 rounded-2xl flex items-center justify-between group hover:border-zinc-700 transition-colors">
                                <div className="cursor-pointer flex-1" onClick={() => openExerciseDetail(ex.name)}>
                                    <h4 className="font-bold text-white text-sm">{ex.name}</h4>
                                    <div className="flex items-center gap-2 mt-1">
                                        <span className="text-xs text-zinc-500 bg-zinc-800 px-2 py-0.5 rounded">{ex.type}</span>
                                        <span className="text-xs text-zinc-500">{ex.equipment}</span>
                                    </div>
                                </div>
                                <button
                                    onClick={() => openManualWorkoutModal({
                                        date: getTodayDateString(),
                                        title: 'New Workout',
                                        focus: browsingMuscle,
                                        exercises: [ex.name],
                                        completed: false
                                    })}
                                    className="w-8 h-8 rounded-full bg-[#ccf303]/10 text-[#ccf303] flex items-center justify-center hover:bg-[#ccf303] hover:text-black transition-all"
                                >
                                    <Plus size={16} />
                                </button>
                            </div>
                        ))}
                        {EXERCISE_DB.filter(ex => ex.target === browsingMuscle || ex.muscle === browsingMuscle).length === 0 && (
                            <div className="text-center py-10 text-zinc-500 text-sm">No exercises found.</div>
                        )}
                    </div>
                </div>
            );
        }

        return (
            <div className="space-y-6">
                <div className="flex justify-between items-center">
                    <h3 className="text-lg font-bold text-white">Muscle Groups</h3>
                    <button onClick={() => setShowAllZones(!showAllZones)} className="text-xs text-[#ccf303] font-bold hover:underline">
                        {showAllZones ? 'Show Less' : 'View All'}
                    </button>
                </div>

                {showAllZones ? (
                    <div className="grid grid-cols-2 gap-3 animate-fade-in">
                        {ZONES.map(zone => (
                            <div key={zone.id} onClick={() => setBrowsingMuscle(zone.id)} className="relative h-24 rounded-2xl overflow-hidden cursor-pointer group border border-zinc-800 hover:border-[#ccf303]/50 transition-all">
                                <img src={zone.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 opacity-60 group-hover:opacity-80" />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent p-3 flex flex-col justify-end">
                                    <span className="font-bold text-white text-sm">{zone.name}</span>
                                    <span className="text-[10px] text-zinc-400">{zone.count}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="flex gap-4 overflow-x-auto pb-4 hide-scrollbar snap-x">
                        {ZONES.map(zone => (
                            <div key={zone.id} onClick={() => setBrowsingMuscle(zone.id)} className="flex-shrink-0 w-32 h-40 rounded-3xl overflow-hidden cursor-pointer group border border-zinc-800 hover:border-[#ccf303] transition-all relative snap-center">
                                <img src={zone.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/20 to-black/90 p-4 flex flex-col justify-end">
                                    <h4 className="font-bold text-white text-lg leading-tight">{zone.name}</h4>
                                    <p className="text-[10px] text-zinc-400 mt-1">{zone.count}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                <div>
                    <h3 className="text-lg font-bold text-white mb-4">Featured Programs</h3>
                    <div className="space-y-4">
                        {PROGRAMS.map(prog => (
                            <div key={prog.id} className="relative h-48 rounded-3xl overflow-hidden group cursor-pointer border border-transparent hover:border-zinc-700 transition-all" onClick={() => generateProgramDetails(prog)}>
                                <div className={`absolute inset-0 bg-gradient-to-br ${prog.color} opacity-80 group-hover:opacity-100 transition-opacity`}></div>
                                <div className="absolute inset-0 p-6 flex flex-col justify-end">
                                    <h3 className="text-2xl font-bold text-white mb-1">{prog.title}</h3>
                                    <div className="flex gap-2 text-white/80 text-xs font-medium">
                                        <span>{prog.duration}</span>
                                        <span>•</span>
                                        <span>{prog.level}</span>
                                    </div>
                                </div>
                                <ArrowRight className="absolute top-6 right-6 text-white/50 group-hover:text-white transition-colors" />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        );
    };

    const renderDashboard = () => (
        <div className="space-y-6 animate-fade-in pb-24">
            {/* Header */}
            <div className="flex justify-between items-center pt-8">
                <div>
                    <h2 className="text-3xl font-bold text-white tracking-tight">Hello, <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ccf303] to-green-400">{preferences.name}</span></h2>
                    <p className="text-zinc-400 font-medium text-sm">Let's crush your goals today!</p>
                </div>
                <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-[#ccf303] cursor-pointer hover:shadow-[0_0_15px_rgba(204,243,3,0.4)] transition-shadow" onClick={() => setActiveTab('profile')}>
                    {userAvatar ? <img src={userAvatar} className="w-full h-full object-cover" /> : <User size={24} className="text-zinc-600 m-auto mt-2" />}
                </div>
            </div>

            {/* Mood Tracker */}
            <div className="bg-zinc-900/40 backdrop-blur-md border border-zinc-800 p-4 rounded-3xl">
                <p className="text-xs text-zinc-500 font-bold uppercase mb-3">How do you feel today?</p>
                <div className="flex justify-between gap-2">
                    {[
                        { id: 'tired', icon: Frown, label: 'Tired', color: 'text-blue-400' },
                        { id: 'okay', icon: Meh, label: 'Okay', color: 'text-zinc-300' },
                        { id: 'good', icon: Smile, label: 'Good', color: 'text-[#ccf303]' },
                        { id: 'fire', icon: Zap, label: 'On Fire', color: 'text-orange-500' }
                    ].map(mood => (
                        <button
                            key={mood.id}
                            onClick={() => {
                                setDailyMood(mood.id);
                                triggerToast(`Feeling ${mood.label}!`);
                            }}
                            className={`flex-1 flex flex-col items-center gap-1 p-3 rounded-2xl transition-all ${dailyMood === mood.id ? 'bg-zinc-800 scale-105 shadow-lg border border-zinc-700' : 'hover:bg-zinc-800/50'}`}
                        >
                            <mood.icon size={24} className={mood.color} fill={dailyMood === mood.id ? "currentColor" : "none"} fillOpacity={0.2} />
                            <span className="text-[10px] font-medium text-zinc-500">{mood.label}</span>
                        </button>
                    ))}
                </div>
            </div>

            {/* Water Tracker Teaser - Moved from Diet */}
            <div onClick={() => setShowWaterTracker(true)} className="bg-gradient-to-r from-cyan-900/40 to-blue-900/40 border border-cyan-500/20 p-5 rounded-3xl flex items-center justify-between cursor-pointer hover:border-cyan-500/50 transition-all group relative overflow-hidden">
                <div className="absolute inset-0 bg-cyan-500/5 group-hover:bg-cyan-500/10 transition-colors"></div>
                <div className="flex items-center gap-4 relative z-10">
                    <div className="w-12 h-12 rounded-2xl bg-cyan-500/20 flex items-center justify-center">
                        <Droplets className="text-cyan-400 group-hover:scale-110 transition-transform" />
                    </div>
                    <div>
                        <h3 className="font-bold text-white">Water Intake</h3>
                        <p className="text-xs text-cyan-300">{(todayWaterIntake / 1000).toFixed(1)}L / {(waterGoal / 1000).toFixed(1)}L</p>
                    </div>
                </div>
                <div className="bg-black/40 px-3 py-1 rounded-full text-xs font-bold text-white border border-white/10 relative z-10">
                    + Add
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-3">
                <MetricCard icon={Flame} label="Calories" value={`${todayCalories}`} subtext="Burned" color="bg-orange-500" />
                <MetricCard icon={Timer} label="Minutes" value={`${todayMinutes}`} subtext="Active" color="bg-blue-500" />
            </div>

            {/* Activity Chart */}
            <div className="bg-zinc-900/50 p-5 rounded-3xl border border-zinc-800 backdrop-blur-sm">
                <div className="flex justify-between items-center mb-4">
                    <h3 className="font-bold text-white flex items-center gap-2"><Activity size={18} className="text-[#ccf303]" /> Activity</h3>
                    <span className="text-xs text-zinc-500 font-medium bg-zinc-800 px-2 py-1 rounded-lg">Last 7 Days</span>
                </div>
                <ActivityChart logs={workoutLogs} />
            </div>

            {/* Habits Section */}
            <div>
                <div className="flex justify-between items-center mb-4">
                    <h3 className="font-bold text-white text-lg">Daily Habits</h3>
                    <button onClick={() => setShowAddHabit(true)} className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center text-zinc-400 hover:text-white hover:bg-zinc-700 transition-all"><Plus size={18} /></button>
                </div>
                <div className="space-y-3">
                    {habits.map(habit => (
                        <div key={habit.id} onClick={() => toggleHabit(habit.id)} className={`p-4 rounded-2xl border transition-all duration-300 flex items-center gap-4 cursor-pointer group ${habit.completed ? 'bg-[#ccf303]/10 border-[#ccf303]/30' : 'bg-zinc-900/50 border-zinc-800 hover:border-zinc-700'}`}>
                            <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all ${habit.completed ? 'bg-[#ccf303] text-black scale-110' : 'bg-zinc-800 text-zinc-500 group-hover:bg-zinc-700'}`}>
                                {habit.completed ? <CheckCircle2 size={24} /> : <Activity size={24} />}
                            </div>
                            <div className="flex-1">
                                <h4 className={`font-bold transition-colors ${habit.completed ? 'text-white' : 'text-zinc-300'}`}>{habit.title}</h4>
                                <p className="text-xs text-zinc-500">{habit.target}</p>
                            </div>
                            <button onClick={(e) => deleteHabit(habit.id, e)} className="p-2 text-zinc-600 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100"><Trash2 size={16} /></button>
                        </div>
                    ))}
                    {habits.length === 0 && <div className="text-center text-zinc-600 text-sm py-4">No habits added yet.</div>}
                </div>
            </div>

            {/* Add Habit Modal */}
            {showAddHabit && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-fade-in">
                    <div className="bg-zinc-900 w-full max-w-sm p-6 rounded-3xl border border-zinc-800 shadow-2xl space-y-4">
                        <h3 className="text-xl font-bold text-white">New Habit</h3>
                        <input value={newHabitName} onChange={(e) => setNewHabitName(e.target.value)} placeholder="Habit Name (e.g. Drink Water)" className="w-full bg-black border border-zinc-700 p-4 rounded-xl text-white outline-none focus:border-[#ccf303]" />
                        <input value={newHabitTarget} onChange={(e) => setNewHabitTarget(e.target.value)} placeholder="Target (e.g. 3L)" className="w-full bg-black border border-zinc-700 p-4 rounded-xl text-white outline-none focus:border-[#ccf303]" />
                        <div className="flex gap-3 pt-2">
                            <button onClick={() => setShowAddHabit(false)} className="flex-1 py-3 rounded-xl bg-zinc-800 text-zinc-400 font-bold hover:bg-zinc-700">Cancel</button>
                            <button onClick={addNewHabit} className="flex-1 py-3 rounded-xl bg-[#ccf303] text-black font-bold hover:brightness-110">Add Habit</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );

    const renderPrograms = () => (
        <div className="space-y-6 animate-fade-in pb-24 pt-8">
            <div className="flex items-center justify-between">
                <h2 className="text-3xl font-bold text-white">Workout Programs</h2>
                <button onClick={() => openProgramCreator('WORKOUT', true)} className="bg-[#ccf303] text-black px-4 py-2 rounded-full text-xs font-bold flex items-center gap-2 hover:brightness-110 transition-all shadow-[0_0_15px_rgba(204,243,3,0.3)]">
                    <Plus size={16} /> Create
                </button>
            </div>

            <div className="flex p-1 bg-zinc-900 rounded-xl overflow-hidden border border-zinc-800">
                {['my_plans', 'browse', 'challenges'].map((tab) => (
                    <button
                        key={tab}
                        onClick={() => setProgramsTab(tab as any)}
                        className={`flex-1 py-2.5 text-xs font-bold rounded-lg transition-all ${programsTab === tab ? 'bg-zinc-800 text-white shadow-lg border border-zinc-700' : 'text-zinc-500 hover:text-zinc-300'}`}
                    >
                        {tab === 'my_plans' ? 'My Plans' : tab === 'browse' ? 'Browse' : 'Challenges'}
                    </button>
                ))}
            </div>

            {programsTab === 'my_plans' && (
                <div className="space-y-4">
                    {userPrograms.filter(p => p.status === 'active' && (!p.category || p.category === 'WORKOUT')).length === 0 ? (
                        <div className="text-center py-12 bg-zinc-900/30 rounded-3xl border border-zinc-800 border-dashed">
                            <Dumbbell size={48} className="mx-auto text-zinc-700 mb-4" />
                            <h3 className="text-white font-bold mb-2">No Active Programs</h3>
                            <p className="text-zinc-500 text-sm max-w-xs mx-auto mb-6">Start a new journey with an AI-generated plan or create your own.</p>
                            <button onClick={() => openProgramCreator('WORKOUT', true)} className="text-[#ccf303] font-bold text-sm hover:underline">Create Plan</button>
                        </div>
                    ) : (
                        userPrograms.filter(p => p.status === 'active' && (!p.category || p.category === 'WORKOUT')).map(prog => (
                            <div key={prog.id} className="bg-zinc-900 border border-zinc-800 p-5 rounded-3xl relative overflow-hidden group hover:border-zinc-700 transition-colors">
                                <div className="relative z-10">
                                    <div className="flex justify-between items-start mb-2">
                                        <span className="bg-[#ccf303]/20 text-[#ccf303] text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider">{prog.type} Plan</span>
                                        <button onClick={() => deleteProgram(prog.id)} className="text-zinc-600 hover:text-red-500"><Trash2 size={16} /></button>
                                    </div>
                                    <h3 className="text-xl font-bold text-white mb-1">{prog.title}</h3>
                                    <p className="text-zinc-500 text-xs mb-4">{prog.frequency} days / week • Ends {prog.endDate}</p>
                                    <div className="w-full bg-zinc-800 h-1.5 rounded-full overflow-hidden">
                                        <div className="bg-[#ccf303] h-full w-1/3 shadow-[0_0_10px_#ccf303]"></div>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            )}

            {programsTab === 'browse' && renderMuscleBrowser()}

            {programsTab === 'challenges' && (
                <div className="space-y-6">
                    {/* Leaderboard Teaser */}
                    <div className="bg-gradient-to-r from-purple-900/40 to-blue-900/40 border border-purple-500/20 p-5 rounded-3xl">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-lg font-bold text-white flex items-center gap-2"><Medal size={20} className="text-purple-400" /> Leaderboard</h3>
                            <span className="text-xs bg-black/40 px-2 py-1 rounded text-purple-300">Global Rank</span>
                        </div>
                        <div className="space-y-3">
                            {LEADERBOARD.slice(0, 3).map((user, i) => (
                                <div key={i} className="flex items-center justify-between bg-black/20 p-2 rounded-xl">
                                    <div className="flex items-center gap-3">
                                        <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${i === 0 ? 'bg-yellow-500 text-black' : i === 1 ? 'bg-zinc-400 text-black' : 'bg-orange-700 text-white'}`}>
                                            {user.rank}
                                        </div>
                                        {user.avatar ? <img src={user.avatar} className="w-8 h-8 rounded-full object-cover" /> : <div className="w-8 h-8 rounded-full bg-zinc-700"></div>}
                                        <span className="text-sm text-white font-medium">{user.name}</span>
                                    </div>
                                    <span className="text-xs text-zinc-400 font-bold">{user.points} pts</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="space-y-4">
                        <h3 className="text-lg font-bold text-white">Active Challenges</h3>
                        {userChallenges.map(challenge => (
                            <div key={challenge.id} className="bg-zinc-900 border border-zinc-800 p-4 rounded-3xl flex gap-4 group hover:bg-zinc-900/80 transition-colors">
                                <img src={challenge.image} alt={challenge.title} className="w-20 h-20 rounded-2xl object-cover flex-shrink-0 bg-zinc-800" />
                                <div className="flex-1 py-1">
                                    <h4 className="font-bold text-white mb-1">{challenge.title}</h4>
                                    <p className="text-xs text-zinc-500 mb-3 line-clamp-2">{challenge.description}</p>
                                    <button
                                        onClick={() => toggleChallenge(challenge.id)}
                                        className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${challenge.joined ? 'bg-zinc-800 text-white' : 'bg-[#ccf303] text-black hover:brightness-110'}`}
                                    >
                                        {challenge.joined ? 'Joined' : 'Join Challenge'}
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );

    const renderDiet = () => (
        <>
            <div className="space-y-6 animate-fade-in pb-24 pt-8">
                <div className="flex items-center justify-between">
                    <h2 className="text-3xl font-bold text-white">Nutrition</h2>
                    <button onClick={() => openProgramCreator('DIET', true)} className="bg-[#ccf303] text-black px-4 py-2 rounded-full text-xs font-bold flex items-center gap-2 hover:brightness-110 transition-all shadow-[0_0_15px_rgba(204,243,3,0.3)]">
                        <Plus size={16} /> Plan
                    </button>
                </div>

                {/* Calorie Summary - Fixed Circle Size */}
                <div className="bg-zinc-900 p-5 rounded-3xl border border-zinc-800 flex items-center justify-between relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-[#ccf303]/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
                    <div className="text-center z-10">
                        <p className="text-xs text-zinc-500 font-bold uppercase mb-1">Eaten</p>
                        <p className="text-2xl font-bold text-white">{todayCaloriesIn}</p>
                    </div>
                    <div className="relative w-20 h-20 flex items-center justify-center z-10">
                        <svg className="w-full h-full -rotate-90">
                            <circle cx="40" cy="40" r="32" fill="none" stroke="#27272a" strokeWidth="5" />
                            <circle cx="40" cy="40" r="32" fill="none" stroke="#ccf303" strokeWidth="5" strokeDasharray={`${2 * Math.PI * 32}`} strokeDashoffset={`${2 * Math.PI * 32 * (1 - Math.min(todayCaloriesIn / 2500, 1))}`} strokeLinecap="round" />
                        </svg>
                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                            <span className="text-[10px] font-bold text-zinc-400">Goal</span>
                            <span className="text-xs font-bold text-white">2500</span>
                        </div>
                    </div>
                    <div className="text-center z-10">
                        <p className="text-xs text-zinc-500 font-bold uppercase mb-1">Burned</p>
                        <p className="text-2xl font-bold text-orange-500">{todayCalories}</p>
                    </div>
                </div>

                {/* Explore Food - Moved Here & Horizontal Scroll */}
                <div>
                    <h3 className="text-lg font-bold text-white mb-4">Explore Food</h3>
                    <div className="flex gap-4 overflow-x-auto pb-4 hide-scrollbar snap-x">
                        {MEAL_CATEGORIES.map(cat => (
                            <div key={cat.id} onClick={() => setSelectedMealCategory(cat)} className="flex-shrink-0 w-32 h-32 rounded-2xl overflow-hidden cursor-pointer group border border-zinc-800 hover:border-zinc-600 transition-all relative snap-center">
                                <img src={cat.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                                <div className="absolute inset-0 bg-black/50 flex items-center justify-center backdrop-blur-[1px]">
                                    <span className="font-bold text-white text-sm">{cat.name}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Meal Logs */}
                <div className="space-y-4">
                    <div className="flex justify-between items-center">
                        <h3 className="text-lg font-bold text-white">Today's Meals</h3>
                    </div>

                    {['Breakfast', 'Lunch', 'Dinner', 'Snack'].map((meal) => {
                        const logs = dietLogs.filter(l => l.mealType === meal && l.date === getTodayDateString());
                        const cals = logs.reduce((acc, l) => acc + l.calories, 0);

                        return (
                            <div key={meal} className="bg-zinc-900/50 rounded-2xl border border-zinc-800 overflow-hidden">
                                <div className="p-4 flex justify-between items-center bg-zinc-900/80">
                                    <h4 className="font-bold text-white text-sm">{meal}</h4>
                                    <div className="flex items-center gap-3">
                                        <span className="text-xs text-zinc-500 font-bold">{cals} cal</span>
                                        <button onClick={() => openFoodPicker(meal as any)} className="w-6 h-6 rounded-lg bg-[#ccf303]/10 text-[#ccf303] flex items-center justify-center hover:bg-[#ccf303] hover:text-black transition-all">
                                            <Plus size={14} />
                                        </button>
                                    </div>
                                </div>
                                {logs.length > 0 && (
                                    <div className="divide-y divide-zinc-800">
                                        {logs.map(log => (
                                            <div key={log.id} className="p-3 flex justify-between items-center hover:bg-zinc-800/50 group">
                                                <div>
                                                    <p className="text-sm text-zinc-300">{log.name}</p>
                                                    <p className="text-[10px] text-zinc-500">{log.protein} protein</p>
                                                </div>
                                                <div className="flex items-center gap-3">
                                                    <span className="text-xs text-zinc-400">{log.calories}</span>
                                                    <button onClick={() => deleteFoodLog(log.id)} className="text-zinc-600 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity">
                                                        <Trash2 size={14} />
                                                    </button>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>

                {/* Meal Suggestion */}
                {dailyMeal ? (
                    <div className="bg-zinc-900 border border-zinc-800 p-5 rounded-3xl relative overflow-hidden">
                        <div className="flex justify-between items-start mb-4 relative z-10">
                            <h3 className="font-bold text-white">Chef's Suggestion</h3>
                            <button onClick={generateMealSuggestion} className="text-xs text-[#ccf303] flex items-center gap-1 hover:underline">
                                <RefreshCw size={12} /> Refresh
                            </button>
                        </div>
                        {dailyMeal.image && <img src={dailyMeal.image} className="w-full h-40 object-cover rounded-2xl mb-4 bg-zinc-800 opacity-80" />}
                        <h4 className="text-lg font-bold text-white relative z-10">{dailyMeal.name}</h4>
                        <div className="flex gap-4 mt-2 mb-4 text-xs text-zinc-400 relative z-10">
                            <span className="flex items-center gap-1"><Flame size={12} className="text-orange-500" /> {dailyMeal.calories} cal</span>
                            <span className="flex items-center gap-1"><Dumbbell size={12} className="text-[#ccf303]" /> {dailyMeal.protein}</span>
                        </div>
                        <p className="text-sm text-zinc-500 leading-relaxed mb-4 relative z-10">{dailyMeal.recipe}</p>

                        <button onClick={openShoppingList} className="w-full py-3 bg-zinc-800 hover:bg-zinc-700 text-white text-xs font-bold rounded-xl flex items-center justify-center gap-2 transition-colors border border-zinc-700 relative z-10">
                            <ShoppingBag size={14} /> Generate Shopping List
                        </button>
                    </div>
                ) : (
                    <button onClick={generateMealSuggestion} className="w-full py-12 border-2 border-dashed border-zinc-800 rounded-3xl flex flex-col items-center justify-center text-zinc-500 hover:text-[#ccf303] hover:border-[#ccf303] transition-all gap-3 group bg-zinc-900/30">
                        <ChefHat size={32} className="group-hover:scale-110 transition-transform" />
                        <span className="font-bold text-sm">Generate AI Meal Idea</span>
                        {loading && <Loader2 className="animate-spin" />}
                    </button>
                )}
            </div>

            {/* Food Picker Modal */}
            {showFoodPicker && (
                <div className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center bg-black/90 backdrop-blur-lg p-4 animate-fade-in">
                    <div className="bg-zinc-900 w-full max-w-sm max-h-[85vh] flex flex-col rounded-3xl border border-zinc-700 shadow-2xl overflow-hidden">
                        <div className="p-4 border-b border-zinc-800 flex justify-between items-center">
                            <h3 className="font-bold text-white">Add to {logMealType}</h3>
                            <button onClick={() => setShowFoodPicker(false)} className="text-zinc-400 hover:text-white"><X size={20} /></button>
                        </div>

                        <div className="p-4 bg-zinc-900">
                            <div className="bg-black border border-zinc-800 rounded-xl flex items-center px-3 py-2.5 mb-4">
                                <Search size={16} className="text-zinc-500 mr-2" />
                                <input
                                    value={foodSearch}
                                    onChange={e => setFoodSearch(e.target.value)}
                                    placeholder="Search foods..."
                                    className="bg-transparent w-full text-white text-sm outline-none placeholder:text-zinc-600"
                                />
                            </div>

                            {/* Quick Add Custom */}
                            <div className="bg-zinc-800/50 p-3 rounded-xl border border-zinc-800 mb-2">
                                <p className="text-[10px] uppercase font-bold text-zinc-500 mb-2">Quick Add</p>
                                <div className="flex gap-2 mb-2">
                                    <input
                                        placeholder="Name"
                                        value={customFoodForm.name}
                                        onChange={e => setCustomFoodForm({ ...customFoodForm, name: e.target.value })}
                                        className="flex-[2] bg-black rounded-lg px-2 py-1.5 text-xs text-white border border-zinc-700 outline-none"
                                    />
                                    <input
                                        placeholder="Cals"
                                        type="number"
                                        value={customFoodForm.calories}
                                        onChange={e => setCustomFoodForm({ ...customFoodForm, calories: e.target.value })}
                                        className="flex-1 bg-black rounded-lg px-2 py-1.5 text-xs text-white border border-zinc-700 outline-none"
                                    />
                                </div>
                                <input
                                    placeholder="Protein (e.g. 20g)"
                                    value={customFoodForm.protein}
                                    onChange={e => setCustomFoodForm({ ...customFoodForm, protein: e.target.value })}
                                    className="w-full bg-black rounded-lg px-2 py-1.5 text-xs text-white border border-zinc-700 outline-none mb-2"
                                />
                                <button onClick={addCustomFoodLog} className="w-full py-2 bg-white/10 hover:bg-white/20 text-white text-xs font-bold rounded-lg transition-colors">Add Custom Food</button>
                            </div>
                        </div>

                        <div className="flex-1 overflow-y-auto p-2 space-y-1">
                            {FOOD_DB.filter(f => f.name.toLowerCase().includes(foodSearch.toLowerCase())).map(food => (
                                <button
                                    key={food.id}
                                    onClick={() => addFoodLog(food)}
                                    className="w-full text-left p-3 hover:bg-zinc-800 rounded-xl flex justify-between items-center group transition-colors"
                                >
                                    <div>
                                        <div className="text-white font-medium text-sm">{food.name}</div>
                                        <div className="text-xs text-zinc-500">{food.serving} • {food.calories} cal</div>
                                    </div>
                                    <Plus size={16} className="text-zinc-600 group-hover:text-[#ccf303]" />
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </>
    );

    const renderSchedule = () => (
        <div className="space-y-6 animate-fade-in pb-24 pt-8">
            <h2 className="text-3xl font-bold text-white">Schedule</h2>

            {/* Calendar Strip */}
            <div className="bg-zinc-900 border border-zinc-800 p-4 rounded-3xl">
                <div className="flex justify-between items-center mb-4">
                    <h3 className="font-bold text-white">{calendarDate.toLocaleString('default', { month: 'long', year: 'numeric' })}</h3>
                    <div className="flex gap-2">
                        <button onClick={() => changeMonth(-1)} className="p-1 text-zinc-400 hover:text-white"><ChevronLeft size={20} /></button>
                        <button onClick={() => changeMonth(1)} className="p-1 text-zinc-400 hover:text-white"><ChevronRight size={20} /></button>
                    </div>
                </div>
                <div className="grid grid-cols-7 gap-1 text-center mb-2">
                    {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => <span key={i} className="text-[10px] text-zinc-600 font-bold">{d}</span>)}
                </div>
                <div className="grid grid-cols-7 gap-y-2 gap-x-1">
                    {Array(getFirstDayOfMonth(calendarDate.getFullYear(), calendarDate.getMonth())).fill(null).map((_, i) => <div key={`e-${i}`} />)}
                    {Array(getDaysInMonth(calendarDate.getFullYear(), calendarDate.getMonth())).fill(null).map((_, i) => {
                        const day = i + 1;
                        const dateStr = `${calendarDate.getFullYear()}-${String(calendarDate.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
                        const hasWorkout = scheduledWorkouts.some(w => w.date === dateStr);
                        const isSelected = selectedDate === dateStr;
                        const isToday = dateStr === getTodayDateString();

                        return (
                            <button
                                key={i}
                                onClick={() => setSelectedDate(dateStr)}
                                className={`h-9 w-9 rounded-full flex flex-col items-center justify-center text-xs font-medium relative transition-all ${isSelected ? 'bg-[#ccf303] text-black font-bold shadow-lg shadow-[#ccf303]/20' : isToday ? 'text-[#ccf303] border border-[#ccf303]' : 'text-zinc-400 hover:bg-zinc-800'}`}
                            >
                                {day}
                                {hasWorkout && !isSelected && <div className="absolute bottom-1 w-1 h-1 rounded-full bg-[#ccf303]"></div>}
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* Selected Date View */}
            <div className="space-y-4">
                <div className="flex justify-between items-center">
                    <h3 className="text-lg font-bold text-white">
                        {selectedDate === getTodayDateString() ? "Today's Plan" : `Plan for ${selectedDate}`}
                    </h3>
                    <button onClick={() => openManualWorkoutModal()} className="text-xs font-bold text-[#ccf303] hover:underline flex items-center gap-1">
                        <Plus size={14} /> Add Workout
                    </button>
                </div>

                {scheduledWorkouts.filter(w => w.date === selectedDate).length === 0 ? (
                    <div className="text-center py-12 border border-dashed border-zinc-800 rounded-3xl bg-zinc-900/30">
                        <p className="text-zinc-500 text-sm mb-2">Rest day</p>
                        <button onClick={() => openManualWorkoutModal()} className="px-4 py-2 bg-zinc-800 text-white text-xs font-bold rounded-full hover:bg-zinc-700">Add Workout</button>
                    </div>
                ) : (
                    scheduledWorkouts.filter(w => w.date === selectedDate).map((workout, i) => (
                        <div key={i} className={`bg-zinc-900 border p-5 rounded-3xl relative overflow-hidden group ${workout.completed ? 'border-[#ccf303]/30' : 'border-zinc-800'}`}>
                            {workout.completed && (
                                <div className="absolute top-0 right-0 bg-[#ccf303] text-black text-[10px] font-bold px-3 py-1 rounded-bl-xl">COMPLETED</div>
                            )}

                            <div className="flex justify-between items-start mb-2 pr-8">
                                <div>
                                    <h4 className={`text-xl font-bold ${workout.completed ? 'text-[#ccf303]' : 'text-white'}`}>{workout.title}</h4>
                                    <p className="text-xs text-zinc-500">{workout.focus} • {workout.exercises.length} Exercises</p>
                                </div>
                                <div className="flex gap-2">
                                    {!workout.completed && (
                                        <button onClick={() => openManualWorkoutModal(workout)} className="p-2 bg-zinc-800 rounded-full text-zinc-400 hover:text-white"><Pencil size={14} /></button>
                                    )}
                                    <button onClick={() => { setSelectedDate(workout.date); deleteWorkout(); }} className="p-2 bg-zinc-800 rounded-full text-zinc-400 hover:text-red-500"><Trash2 size={14} /></button>
                                </div>
                            </div>

                            <div className="space-y-1 mb-6">
                                {workout.exercises.slice(0, 3).map((ex, idx) => (
                                    <div key={idx} className="flex items-center gap-2 text-xs text-zinc-400">
                                        <div className="w-1.5 h-1.5 rounded-full bg-zinc-700"></div>
                                        {ex}
                                    </div>
                                ))}
                                {workout.exercises.length > 3 && <div className="text-[10px] text-zinc-600 pl-3.5">+{workout.exercises.length - 3} more</div>}
                            </div>

                            {!workout.completed && (
                                <button
                                    onClick={() => startWorkoutSession(workout)}
                                    className="w-full py-3 bg-white text-black font-bold rounded-xl hover:bg-[#ccf303] transition-colors flex items-center justify-center gap-2"
                                >
                                    <Play size={18} fill="currentColor" /> Start Session
                                </button>
                            )}
                        </div>
                    ))
                )}
            </div>
        </div>
    );

    const renderCoach = () => (
        <div className="flex flex-col h-[calc(100vh-100px)] animate-fade-in pt-8">
            <div className="flex-none mb-4">
                <h2 className="text-3xl font-bold text-white">Pulse Coach</h2>
                <p className="text-zinc-500 text-sm">AI-powered fitness assistant</p>
            </div>

            <div className="flex-1 overflow-y-auto space-y-4 pr-2 pb-4 scroll-smooth hide-scrollbar">
                {chatHistory.map((msg, i) => (
                    <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                        <div className={`max-w-[85%] p-4 rounded-2xl ${msg.role === 'user' ? 'bg-[#ccf303] text-black rounded-tr-none shadow-lg' : 'bg-zinc-800 text-zinc-200 rounded-tl-none border border-zinc-700'}`}>
                            {msg.isImage ? (
                                <img src={msg.image} className="rounded-xl w-full" alt="AI Gen" />
                            ) : (
                                <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.text}</p>
                            )}
                            {msg.role === 'model' && i === chatHistory.length - 1 && loading && (
                                <span className="inline-block w-1.5 h-4 ml-1 bg-zinc-500 animate-pulse align-middle"></span>
                            )}
                        </div>
                    </div>
                ))}
                <div ref={messagesEndRef} />
            </div>

            <div className="flex-none pt-2">
                {/* Toolbar */}
                <div className="flex gap-2 mb-2 overflow-x-auto hide-scrollbar">
                    <button onClick={generateDailyWorkout} className="flex-shrink-0 px-3 py-1.5 bg-zinc-900 border border-zinc-800 rounded-full text-[10px] text-zinc-400 hover:text-white hover:border-zinc-600 transition-all flex items-center gap-1">
                        <Dumbbell size={12} /> Suggest Workout
                    </button>
                    <button onClick={generateMealSuggestion} className="flex-shrink-0 px-3 py-1.5 bg-zinc-900 border border-zinc-800 rounded-full text-[10px] text-zinc-400 hover:text-white hover:border-zinc-600 transition-all flex items-center gap-1">
                        <Utensils size={12} /> Meal Idea
                    </button>
                    <button onClick={generateMotivationPoster} className="flex-shrink-0 px-3 py-1.5 bg-zinc-900 border border-zinc-800 rounded-full text-[10px] text-zinc-400 hover:text-white hover:border-zinc-600 transition-all flex items-center gap-1">
                        <ImageIcon size={12} /> Motivation
                    </button>
                    <button onClick={() => openProgramCreator('WORKOUT')} className="flex-shrink-0 px-3 py-1.5 bg-zinc-900 border border-zinc-800 rounded-full text-[10px] text-zinc-400 hover:text-white hover:border-zinc-600 transition-all flex items-center gap-1">
                        <CalendarRange size={12} /> New Plan
                    </button>
                </div>

                {/* Input Area */}
                <div className="relative flex items-center gap-2">
                    <div className="flex-1 bg-zinc-900 rounded-2xl border border-zinc-800 focus-within:border-[#ccf303] transition-colors flex items-center pr-2">
                        <input
                            value={chatInput}
                            onChange={e => setChatInput(e.target.value)}
                            onKeyDown={e => e.key === 'Enter' && !loading && handleChat()}
                            placeholder={uploadedImage ? "Ask about this image..." : "Ask Pulse..."}
                            className="flex-1 bg-transparent p-4 text-white outline-none placeholder:text-zinc-600 text-sm"
                            disabled={loading}
                        />

                        {uploadedImage && (
                            <div className="relative mr-2 group">
                                <img src={uploadedImage} className="w-8 h-8 rounded-lg object-cover border border-zinc-700" />
                                <button onClick={() => setUploadedImage(null)} className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-0.5 opacity-0 group-hover:opacity-100 transition-opacity"><X size={10} /></button>
                            </div>
                        )}

                        <div className="flex items-center gap-1">
                            <button onClick={() => fileInputRef.current?.click()} className="p-2 text-zinc-500 hover:text-white transition-colors">
                                <Camera size={20} />
                            </button>
                            <button
                                onMouseDown={startVoiceRecording}
                                onMouseUp={stopVoiceRecording}
                                onTouchStart={startVoiceRecording}
                                onTouchEnd={stopVoiceRecording}
                                className={`p-2 transition-colors ${isRecording ? 'text-red-500 scale-110' : 'text-zinc-500 hover:text-white'}`}
                            >
                                {isRecording ? <MicOff size={20} /> : <Mic size={20} />}
                            </button>
                        </div>
                        <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleImageUpload} />
                    </div>

                    <button
                        onClick={uploadedImage ? sendImageWithPrompt : handleChat}
                        disabled={loading || (!chatInput && !uploadedImage)}
                        className="w-12 h-12 bg-[#ccf303] rounded-2xl flex items-center justify-center text-black disabled:opacity-50 disabled:cursor-not-allowed hover:scale-105 transition-all shadow-lg shadow-[#ccf303]/20"
                    >
                        {loading ? <Loader2 size={20} className="animate-spin" /> : <Send size={20} className="ml-0.5" />}
                    </button>
                </div>
            </div>
        </div>
    );

    const renderProfile = () => (
        <div className="space-y-6 animate-fade-in pb-24">
            <div className="relative pt-12 pb-6 text-center">
                <div className="w-32 h-32 mx-auto rounded-full p-1 bg-gradient-to-tr from-[#ccf303] to-transparent relative">
                    <div className="w-full h-full rounded-full bg-zinc-900 overflow-hidden relative group border-4 border-zinc-900 shadow-2xl">
                        {userAvatar ? <img src={userAvatar} className="w-full h-full object-cover" /> : <User size={48} className="text-zinc-600 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />}
                        <button onClick={generateAvatar} className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white gap-2 text-xs font-bold backdrop-blur-sm">
                            <RefreshCw size={16} /> Update AI
                        </button>
                    </div>
                    {loading && <div className="absolute bottom-0 right-0 bg-zinc-900 rounded-full p-2 border border-zinc-700"><Loader2 size={16} className="animate-spin text-[#ccf303]" /></div>}
                </div>
                <h2 className="text-2xl font-bold text-white mt-4">{preferences.name}</h2>
                <div className="flex justify-center gap-2 mt-2">
                    <span className="bg-zinc-800 px-3 py-1 rounded-full text-xs text-zinc-400 border border-zinc-700">{preferences.goal}</span>
                    <div className="flex items-center gap-1 bg-orange-500/10 px-3 py-1 rounded-full text-xs text-orange-500 border border-orange-500/20">
                        <Flame size={10} />
                        {calculateStreak()} Day Streak
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-3 gap-3 text-center">
                <div className="bg-zinc-900/50 p-4 rounded-2xl border border-zinc-800 backdrop-blur-sm">
                    <div className="text-2xl font-bold text-white">{workoutLogs.filter(l => new Date(l.date).getTime() > Date.now() - 7 * 24 * 60 * 60 * 1000).length}</div>
                    <div className="text-[10px] text-zinc-500 uppercase tracking-wider mt-1">This Week</div>
                </div>
                <div className="bg-zinc-900/50 p-4 rounded-2xl border border-zinc-800 backdrop-blur-sm">
                    <div className="text-2xl font-bold text-white">{workoutLogs.length}</div>
                    <div className="text-[10px] text-zinc-500 uppercase tracking-wider mt-1">Total</div>
                </div>
                <div className="bg-zinc-900/50 p-4 rounded-2xl border border-zinc-800 backdrop-blur-sm">
                    <div className="text-2xl font-bold text-white">{preferences.weight || '-'}</div>
                    <div className="text-[10px] text-zinc-500 uppercase tracking-wider mt-1">Weight (kg)</div>
                </div>
            </div>

            {/* Activity Heatmap */}
            <div className="bg-zinc-900/50 p-5 rounded-3xl border border-zinc-800 backdrop-blur-sm">
                <h3 className="text-sm font-bold text-white flex items-center gap-2 mb-4"><Activity size={16} className="text-[#ccf303]" /> Activity Heatmap</h3>
                <div className="grid grid-cols-7 gap-1">
                    {Array.from({ length: 35 }).map((_, i) => {
                        const date = new Date();
                        date.setDate(date.getDate() - (34 - i));
                        const dateStr = date.toISOString().split('T')[0];
                        const dayLogs = workoutLogs.filter(l => l.date === dateStr);
                        const intensity = dayLogs.length > 0 ? (dayLogs.length > 2 ? 'bg-[#ccf303]' : dayLogs.length > 1 ? 'bg-[#ccf303]/70' : 'bg-[#ccf303]/40') : 'bg-zinc-800';

                        return (
                            <div key={i} className={`w-full aspect-square rounded-sm ${intensity} transition-all hover:scale-110`} title={dateStr} />
                        )
                    })}
                </div>
                <div className="flex justify-between items-center mt-2 text-[10px] text-zinc-500">
                    <span>Less</span>
                    <span>More</span>
                </div>
            </div>

            {/* Progress Photos */}
            <div className="bg-zinc-900/50 p-5 rounded-3xl border border-zinc-800 backdrop-blur-sm">
                <div className="flex justify-between items-center mb-4">
                    <h3 className="text-sm font-bold text-white flex items-center gap-2"><Camera size={16} className="text-[#ccf303]" /> Progress Photos</h3>
                    <button onClick={() => photoInputRef.current?.click()} className="text-xs text-[#ccf303] font-bold">+ Add Photo</button>
                    <input type="file" ref={photoInputRef} className="hidden" accept="image/*" onChange={handleProfilePhotoUpload} />
                </div>
                <div className="flex gap-3 overflow-x-auto hide-scrollbar pb-2">
                    {progressPhotos.length === 0 ? (
                        <div className="w-full text-center text-zinc-500 text-xs py-4">No photos yet. Capture your journey!</div>
                    ) : (
                        progressPhotos.map((photo, i) => (
                            <div key={i} className="flex-shrink-0 w-24 h-32 rounded-xl overflow-hidden border border-zinc-700 relative group">
                                <img src={photo} className="w-full h-full object-cover" />
                                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                    <span className="text-[10px] text-white font-bold">Week {progressPhotos.length - i}</span>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>

            {/* Progress Charts */}
            <div className="space-y-4">
                <h3 className="text-sm font-bold text-white flex items-center gap-2"><BarChart3 size={16} className="text-[#ccf303]" /> Weekly Analytics</h3>

                <div className="bg-zinc-900/50 p-4 rounded-3xl border border-zinc-800 backdrop-blur-sm">
                    <div className="flex justify-between items-center mb-2">
                        <span className="text-xs text-zinc-500 uppercase font-bold tracking-wider">Weekly Activity (min)</span>
                    </div>
                    <ActivityChart logs={workoutLogs} />
                </div>

                <div className="bg-zinc-900/50 p-4 rounded-3xl border border-zinc-800 backdrop-blur-sm">
                    <div className="flex justify-between items-center mb-2">
                        <span className="text-xs text-zinc-500 uppercase font-bold tracking-wider">Weight History</span>
                    </div>
                    <WeightChart data={weightHistory} />
                </div>
            </div>

            {/* Achievements Section */}
            <div className="space-y-4">
                <h3 className="text-sm font-bold text-white flex items-center gap-2"><Trophy size={16} className="text-[#ccf303]" /> Achievements</h3>
                <div className="grid grid-cols-2 gap-3">
                    {ACHIEVEMENTS.map(ach => {
                        // Simple logic to check if unlocked (mock logic for demo)
                        let unlocked = false;
                        if (ach.id === 'first_step' && workoutLogs.length > 0) unlocked = true;
                        if (ach.id === 'on_fire' && calculateStreak() >= 3) unlocked = true;
                        if (ach.id === 'dedicated' && workoutLogs.length >= 10) unlocked = true;
                        if (ach.id === 'early_bird') unlocked = false; // Mock

                        return (
                            <div key={ach.id} className={`p-4 rounded-2xl border flex items-center gap-3 transition-all ${unlocked ? 'bg-zinc-900/60 border-zinc-800' : 'bg-zinc-900/30 border-zinc-800/50 opacity-50'}`}>
                                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${unlocked ? ach.bg : 'bg-zinc-800'}`}>
                                    <ach.icon size={20} className={unlocked ? ach.color : 'text-zinc-600'} />
                                </div>
                                <div>
                                    <h4 className={`text-sm font-bold ${unlocked ? 'text-white' : 'text-zinc-500'}`}>{ach.title}</h4>
                                    <p className="text-[10px] text-zinc-500 leading-tight">{ach.desc}</p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            <div className="bg-zinc-900/30 rounded-3xl border border-zinc-800 overflow-hidden backdrop-blur-sm">
                <div onClick={() => setShowSettings(true)} className="p-4 flex items-center justify-between hover:bg-zinc-900/50 cursor-pointer border-b border-zinc-800/50 transition-colors">
                    <div className="flex items-center gap-3">
                        <Settings size={20} className="text-zinc-400" />
                        <span className="text-zinc-300">User Settings</span>
                    </div>
                    <ChevronRight size={16} className="text-zinc-700" />
                </div>
                <div className="p-4 flex items-center justify-between hover:bg-zinc-900/50 cursor-pointer border-b border-zinc-800/50 transition-colors">
                    <div className="flex items-center gap-3">
                        <Activity size={20} className="text-zinc-400" />
                        <span className="text-zinc-300">Data Sources</span>
                    </div>
                    <ChevronRight size={16} className="text-zinc-700" />
                </div>
            </div>

            <button className="w-full p-4 rounded-3xl bg-red-500/10 text-red-500 flex items-center justify-center gap-2 hover:bg-red-500/20 transition-colors border border-red-500/20">
                <LogOut size={20} />
                <span>Log Out</span>
            </button>

            {/* Settings Modal */}
            {showSettings && (
                <div className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center bg-black/80 backdrop-blur-lg p-4 animate-fade-in">
                    <div className="bg-zinc-900 w-full max-w-md max-h-[85vh] flex flex-col rounded-3xl border border-zinc-700 shadow-2xl">
                        <div className="p-6 border-b border-zinc-800">
                            <div className="flex justify-between items-center">
                                <h3 className="text-xl font-bold text-white">User Settings</h3>
                                <button onClick={() => setShowSettings(false)} className="text-zinc-400 hover:text-white"><X size={24} /></button>
                            </div>
                        </div>

                        <div className="flex-1 overflow-y-auto p-6 space-y-6">
                            {/* Personal Info Section */}
                            <div className="space-y-4">
                                <h4 className="text-sm font-bold text-[#ccf303] uppercase tracking-wider">Personal Information</h4>

                                <div>
                                    <label className="text-xs text-zinc-500 uppercase font-bold tracking-wider mb-2 block">Display Name</label>
                                    <input
                                        value={preferences.name}
                                        onChange={(e) => updatePreference('name', e.target.value)}
                                        className="w-full bg-black border border-zinc-700 p-4 rounded-xl text-white focus:border-[#ccf303] outline-none"
                                    />
                                </div>

                                <div className="grid grid-cols-2 gap-3">
                                    <div>
                                        <label className="text-xs text-zinc-500 uppercase font-bold tracking-wider mb-2 block">Age</label>
                                        <input
                                            type="number"
                                            value={preferences.age || ''}
                                            onChange={(e) => setPreferences(prev => ({ ...prev, age: parseInt(e.target.value) || undefined }))}
                                            placeholder="25"
                                            className="w-full bg-black border border-zinc-700 p-4 rounded-xl text-white focus:border-[#ccf303] outline-none"
                                        />
                                    </div>
                                    <div>
                                        <label className="text-xs text-zinc-500 uppercase font-bold tracking-wider mb-2 block">Gender</label>
                                        <select
                                            value={preferences.gender || ''}
                                            onChange={(e) => setPreferences(prev => ({ ...prev, gender: e.target.value as any }))}
                                            className="w-full bg-black border border-zinc-700 p-4 rounded-xl text-white focus:border-[#ccf303] outline-none appearance-none"
                                        >
                                            <option value="">Select</option>
                                            <option value="Male">Male</option>
                                            <option value="Female">Female</option>
                                            <option value="Other">Other</option>
                                        </select>
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-3">
                                    <div>
                                        <label className="text-xs text-zinc-500 uppercase font-bold tracking-wider mb-2 block">Height (cm)</label>
                                        <input
                                            type="number"
                                            value={preferences.height || ''}
                                            onChange={(e) => updatePreference('height', e.target.value)}
                                            placeholder="175"
                                            className="w-full bg-black border border-zinc-700 p-4 rounded-xl text-white focus:border-[#ccf303] outline-none"
                                        />
                                    </div>
                                    <div>
                                        <label className="text-xs text-zinc-500 uppercase font-bold tracking-wider mb-2 block">Weight (kg)</label>
                                        <input
                                            type="number"
                                            value={preferences.weight || ''}
                                            onChange={(e) => updatePreference('weight', e.target.value)}
                                            placeholder="75"
                                            className="w-full bg-black border border-zinc-700 p-4 rounded-xl text-white focus:border-[#ccf303] outline-none"
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Fitness Settings */}
                            <div className="space-y-4 pt-4 border-t border-zinc-800">
                                <h4 className="text-sm font-bold text-[#ccf303] uppercase tracking-wider">Fitness Settings</h4>

                                <div>
                                    <label className="text-xs text-zinc-500 uppercase font-bold tracking-wider mb-2 block">Fitness Goal</label>
                                    <div className="grid grid-cols-2 gap-2">
                                        {['Get Fit', 'Build Muscle', 'Lose Weight', 'Endurance'].map(opt => (
                                            <button
                                                key={opt}
                                                onClick={() => updatePreference('goal', opt)}
                                                className={`p-3 rounded-xl text-xs font-medium border transition-all ${preferences.goal === opt ? 'bg-[#ccf303] text-black border-[#ccf303]' : 'bg-zinc-800 text-zinc-400 border-zinc-700 hover:border-zinc-500'}`}
                                            >
                                                {opt}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div>
                                    <label className="text-xs text-zinc-500 uppercase font-bold tracking-wider mb-2 block">Activity Level</label>
                                    <select
                                        value={preferences.activityLevel || ''}
                                        onChange={(e) => setPreferences(prev => ({ ...prev, activityLevel: e.target.value as any }))}
                                        className="w-full bg-black border border-zinc-700 p-4 rounded-xl text-white focus:border-[#ccf303] outline-none appearance-none"
                                    >
                                        <option value="">Select</option>
                                        <option value="Sedentary">Sedentary (Little/No Exercise)</option>
                                        <option value="Lightly Active">Lightly Active (1-3 days/week)</option>
                                        <option value="Moderately Active">Moderately Active (3-5 days/week)</option>
                                        <option value="Very Active">Very Active (6-7 days/week)</option>
                                        <option value="Extremely Active">Extremely Active (Athlete)</option>
                                    </select>
                                </div>
                            </div>

                            {/* Nutrition Settings */}
                            <div className="space-y-4 pt-4 border-t border-zinc-800">
                                <h4 className="text-sm font-bold text-[#ccf303] uppercase tracking-wider">Nutrition Settings</h4>

                                <div>
                                    <label className="text-xs text-zinc-500 uppercase font-bold tracking-wider mb-2 block">Dietary Style</label>
                                    <div className="grid grid-cols-2 gap-2">
                                        {['Balanced', 'Keto', 'Vegan', 'High Protein'].map(opt => (
                                            <button
                                                key={opt}
                                                onClick={() => updatePreference('diet', opt)}
                                                className={`p-3 rounded-xl text-xs font-medium border transition-all ${preferences.diet === opt ? 'bg-[#ccf303] text-black border-[#ccf303]' : 'bg-zinc-800 text-zinc-400 border-zinc-700 hover:border-zinc-500'}`}
                                            >
                                                {opt}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* Preferences */}
                            <div className="space-y-4 pt-4 border-t border-zinc-800">
                                <h4 className="text-sm font-bold text-[#ccf303] uppercase tracking-wider">Preferences</h4>

                                <div>
                                    <label className="text-xs text-zinc-500 uppercase font-bold tracking-wider mb-2 block">Unit System</label>
                                    <div className="grid grid-cols-2 gap-2">
                                        {['Metric', 'Imperial'].map(opt => (
                                            <button
                                                key={opt}
                                                onClick={() => setPreferences(prev => ({ ...prev, unitSystem: opt as any }))}
                                                className={`p-3 rounded-xl text-xs font-medium border transition-all ${preferences.unitSystem === opt ? 'bg-[#ccf303] text-black border-[#ccf303]' : 'bg-zinc-800 text-zinc-400 border-zinc-700 hover:border-zinc-500'}`}
                                            >
                                                {opt} {opt === 'Metric' ? '(kg, cm)' : '(lbs, in)'}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="p-6 border-t border-zinc-800">
                            <button onClick={() => setShowSettings(false)} className="w-full bg-[#ccf303] text-black font-bold py-4 rounded-xl hover:brightness-110">Save Changes</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );

    return (
        <div className={`min-h-screen ${THEME.bg} font-sans selection:bg-[#ccf303] selection:text-black`}>
            <style>{`
        .hide-scrollbar::-webkit-scrollbar { display: none; }
        .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        @keyframes fade-in { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
        .animate-fade-in { animation: fade-in 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards; }

        /* Mobile viewport optimization */
        @supports (-webkit-touch-callout: none) {
          .pb-safe { padding-bottom: env(safe-area-inset-bottom); }
        }

        /* Prevent zoom on input focus (mobile) */
        input, textarea, select {
          font-size: 16px !important;
        }

        /* Mobile keyboard optimization */
        @media screen and (max-width: 768px) {
          .max-w-md { max-width: 100%; }
        }
      `}</style>

            {toastMessage && <Toast message={toastMessage} onClose={() => setToastMessage(null)} />}

            <div className="max-w-md mx-auto min-h-screen relative flex flex-col p-5">
                <div className="flex-1">
                    {activeTab === 'dashboard' && renderDashboard()}
                    {activeTab === 'programs' && renderPrograms()}
                    {activeTab === 'diet' && renderDiet()}
                    {activeTab === 'schedule' && renderSchedule()}
                    {activeTab === 'coach' && renderCoach()}
                    {activeTab === 'profile' && renderProfile()}
                </div>

                <div className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[calc(100%-2rem)] max-w-sm bg-black/90 backdrop-blur-xl border border-white/10 rounded-full p-2 flex justify-between items-center shadow-2xl z-50">
                    {[
                        { id: 'dashboard', icon: LayoutDashboard },
                        { id: 'programs', icon: NotebookPen },
                        { id: 'diet', icon: Apple },
                        { id: 'schedule', icon: Calendar },
                        { id: 'coach', icon: Bot },
                        { id: 'profile', icon: User },
                    ].map((item) => {
                        const isActive = activeTab === item.id;
                        return (
                            <button
                                key={item.id}
                                onClick={() => setActiveTab(item.id as Tab)}
                                className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${isActive ? 'bg-[#ccf303] text-black shadow-[0_0_15px_rgba(204,243,3,0.4)] translate-y-[-8px]' : 'text-zinc-500 hover:text-zinc-300'
                                    }`}
                            >
                                <item.icon size={20} strokeWidth={isActive ? 2.5 : 2} />
                            </button>
                        );
                    })}
                </div>

                {/* Program Creator Modal */}
                {showProgramCreator && (
                    <div className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center bg-black/90 backdrop-blur-lg p-4 animate-fade-in">
                        <div className="bg-zinc-900 w-full max-w-sm p-6 rounded-3xl border border-zinc-700 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto">
                            <div className="flex justify-between items-center mb-2">
                                <div className="flex items-center gap-2">
                                    <h3 className="text-xl font-bold text-white">
                                        {creatorType === 'DIET' ? 'New Diet Plan' : 'New Workout Plan'}
                                    </h3>
                                    <span className="text-[10px] bg-zinc-800 px-2 py-0.5 rounded text-zinc-400 uppercase font-bold">{creatorMode || 'Step 1'}</span>
                                </div>
                                <button onClick={() => setShowProgramCreator(false)} className="text-zinc-400 hover:text-white"><X size={24} /></button>
                            </div>

                            {!creatorMode && !creatorTypeLocked && (
                                <div className="flex gap-2 mb-2 p-1 bg-zinc-800 rounded-xl">
                                    <button onClick={() => setCreatorType('WORKOUT')} className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all ${creatorType === 'WORKOUT' ? 'bg-black text-[#ccf303]' : 'text-zinc-400'}`}>Workout</button>
                                    <button onClick={() => setCreatorType('DIET')} className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all ${creatorType === 'DIET' ? 'bg-black text-[#ccf303]' : 'text-zinc-400'}`}>Diet</button>
                                </div>
                            )}

                            {/* Mode Selection */}
                            {!creatorMode && (
                                <div className="grid grid-cols-1 gap-4">
                                    <button onClick={() => setCreatorMode('AI')} className="bg-zinc-800 p-6 rounded-2xl border border-zinc-700 hover:border-[#ccf303] transition-all text-left group">
                                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#ccf303] to-green-600 flex items-center justify-center mb-3">
                                            <Bot size={20} className="text-black" />
                                        </div>
                                        <h4 className="font-bold text-white mb-1">AI Coach</h4>
                                        <p className="text-xs text-zinc-400">Auto-generate a personalized plan based on your stats and goals.</p>
                                    </button>
                                    {creatorType === 'WORKOUT' && (
                                        <button onClick={() => setCreatorMode('MANUAL')} className="bg-zinc-800 p-6 rounded-2xl border border-zinc-700 hover:border-[#ccf303] transition-all text-left group">
                                            <div className="w-10 h-10 rounded-full bg-zinc-700 flex items-center justify-center mb-3">
                                                <Pencil size={20} className="text-white" />
                                            </div>
                                            <h4 className="font-bold text-white mb-1">Custom Build</h4>
                                            <p className="text-xs text-zinc-400">Manually select exercises and define your weekly routine.</p>
                                        </button>
                                    )}
                                </div>
                            )}

                            {/* Configuration Step */}
                            {creatorMode && creatorStep === 1 && (
                                <div className="space-y-5">
                                    {creatorMode === 'AI' && (
                                        <div className="grid grid-cols-2 gap-3">
                                            <div>
                                                <label className="text-xs text-zinc-500 uppercase font-bold tracking-wider mb-2 block">Height (cm)</label>
                                                <div className="flex items-center bg-black border border-zinc-700 rounded-xl p-3">
                                                    <Ruler size={14} className="text-zinc-500 mr-2" />
                                                    <input
                                                        type="number"
                                                        value={creatorConfig.height}
                                                        onChange={(e) => setCreatorConfig({ ...creatorConfig, height: e.target.value })}
                                                        className="w-full bg-transparent outline-none text-white text-sm"
                                                        placeholder="175"
                                                    />
                                                </div>
                                            </div>
                                            <div>
                                                <label className="text-xs text-zinc-500 uppercase font-bold tracking-wider mb-2 block">Weight (kg)</label>
                                                <div className="flex items-center bg-black border border-zinc-700 rounded-xl p-3">
                                                    <Weight size={14} className="text-zinc-500 mr-2" />
                                                    <input
                                                        type="number"
                                                        value={creatorConfig.weight}
                                                        onChange={(e) => setCreatorConfig({ ...creatorConfig, weight: e.target.value })}
                                                        className="w-full bg-transparent outline-none text-white text-sm"
                                                        placeholder="70"
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    )}

                                    {creatorType === 'WORKOUT' && (
                                        <div>
                                            <label className="text-xs text-zinc-500 uppercase font-bold tracking-wider mb-2 block">Frequency (Days/Week)</label>
                                            <div className="flex gap-2">
                                                {[2, 3, 4, 5, 6].map(num => (
                                                    <button
                                                        key={num}
                                                        onClick={() => setCreatorConfig({ ...creatorConfig, frequency: num })}
                                                        className={`flex-1 py-3 rounded-xl font-bold transition-all ${creatorConfig.frequency === num ? 'bg-[#ccf303] text-black' : 'bg-zinc-800 text-zinc-400'}`}
                                                    >
                                                        {num}
                                                    </button>
                                                ))}
                                            </div>
                                        </div>
                                    )}

                                    <div>
                                        <label className="text-xs text-zinc-500 uppercase font-bold tracking-wider mb-2 block">Duration (Months)</label>
                                        <div className="flex gap-2">
                                            {[1, 2, 3].map(num => (
                                                <button
                                                    key={num}
                                                    onClick={() => setCreatorConfig({ ...creatorConfig, duration: num })}
                                                    className={`flex-1 py-3 rounded-xl font-bold transition-all ${creatorConfig.duration === num ? 'bg-[#ccf303] text-black' : 'bg-zinc-800 text-zinc-400'}`}
                                                >
                                                    {num} Mo
                                                </button>
                                            ))}
                                        </div>
                                    </div>

                                    <div>
                                        <label className="text-xs text-zinc-500 uppercase font-bold tracking-wider mb-2 block">Start Date</label>
                                        <input
                                            type="date"
                                            value={creatorConfig.startDate}
                                            onChange={(e) => setCreatorConfig({ ...creatorConfig, startDate: e.target.value })}
                                            className="w-full bg-black border border-zinc-700 p-4 rounded-xl text-white focus:outline-none focus:border-[#ccf303]"
                                        />
                                    </div>

                                    {creatorMode === 'AI' ? (
                                        <button
                                            onClick={createFullScheduleAI}
                                            disabled={loading}
                                            className="w-full bg-[#ccf303] text-black font-bold py-4 rounded-xl hover:brightness-110 flex items-center justify-center gap-2"
                                        >
                                            {loading ? <Loader2 size={20} className="animate-spin" /> : <Sparkles size={20} />}
                                            {loading ? 'Generating...' : `Generate ${creatorType} Plan`}
                                        </button>
                                    ) : (
                                        <button
                                            onClick={handleStartManualBuild}
                                            className="w-full bg-[#ccf303] text-black font-bold py-4 rounded-xl hover:brightness-110 flex items-center justify-center gap-2"
                                        >
                                            Next: Build Routines <ArrowRight size={18} />
                                        </button>
                                    )}
                                </div>
                            )}

                            {/* Manual Build Step 2 */}
                            {creatorMode === 'MANUAL' && creatorStep === 2 && (
                                <div className="space-y-4">
                                    <div className="flex gap-2 overflow-x-auto pb-2 hide-scrollbar">
                                        {manualRoutines.map((r, i) => (
                                            <button
                                                key={i}
                                                onClick={() => setCurrentRoutineIndex(i)}
                                                className={`whitespace-nowrap px-4 py-2 rounded-full text-xs font-bold border transition-all ${currentRoutineIndex === i ? 'bg-white text-black border-white' : 'bg-zinc-800 text-zinc-500 border-zinc-700'}`}
                                            >
                                                Day {i + 1}
                                            </button>
                                        ))}
                                    </div>

                                    <div className="bg-black/50 p-4 rounded-2xl border border-zinc-800 min-h-[200px]">
                                        <div className="mb-4">
                                            <label className="text-[10px] text-zinc-500 font-bold uppercase block mb-1">Routine Name</label>
                                            <input
                                                value={manualRoutines[currentRoutineIndex].title}
                                                onChange={(e) => {
                                                    const newRoutines = [...manualRoutines];
                                                    newRoutines[currentRoutineIndex].title = e.target.value;
                                                    setManualRoutines(newRoutines);
                                                }}
                                                className="w-full bg-transparent text-white font-bold border-b border-zinc-700 focus:border-[#ccf303] outline-none pb-1"
                                            />
                                        </div>

                                        <div className="space-y-2 mb-4">
                                            {manualRoutines[currentRoutineIndex].exercises.map((ex, exIdx) => (
                                                <div key={exIdx} className="flex justify-between items-center bg-zinc-800 p-2 rounded-lg">
                                                    <span className="text-xs text-white">{ex}</span>
                                                    <button
                                                        onClick={() => {
                                                            const newRoutines = [...manualRoutines];
                                                            newRoutines[currentRoutineIndex].exercises.splice(exIdx, 1);
                                                            setManualRoutines(newRoutines);
                                                        }}
                                                        className="text-zinc-500 hover:text-red-500"
                                                    >
                                                        <X size={14} />
                                                    </button>
                                                </div>
                                            ))}
                                            {manualRoutines[currentRoutineIndex].exercises.length === 0 && (
                                                <div className="text-center py-6 text-zinc-600 text-xs">No exercises added yet.</div>
                                            )}
                                        </div>

                                        <button
                                            onClick={() => openExercisePicker((exName) => {
                                                const newRoutines = [...manualRoutines];
                                                newRoutines[currentRoutineIndex].exercises.push(exName);
                                                setManualRoutines(newRoutines);
                                            })}
                                            className="w-full py-2 border border-dashed border-zinc-700 rounded-lg text-zinc-400 text-xs hover:border-[#ccf303] hover:text-[#ccf303] flex items-center justify-center gap-2"
                                        >
                                            <Plus size={14} /> Add Exercise
                                        </button>
                                    </div>

                                    <div className="flex gap-3">
                                        <button onClick={() => setCreatorStep(1)} className="p-4 rounded-xl bg-zinc-800 text-zinc-400">
                                            <ChevronLeft size={20} />
                                        </button>
                                        <button
                                            onClick={createManualProgramSchedule}
                                            disabled={loading}
                                            className="flex-1 bg-[#ccf303] text-black font-bold rounded-xl hover:brightness-110"
                                        >
                                            {loading ? 'Saving...' : 'Create Program'}
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                )}

                {/* Manual Workout Modal */}
                {showManualModal && (
                    <div className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center bg-black/90 backdrop-blur-lg p-4 animate-fade-in">
                        <div className="bg-zinc-900 w-full max-w-sm p-6 rounded-3xl border border-zinc-700 shadow-2xl space-y-4">
                            <div className="flex justify-between items-center mb-4">
                                <h3 className="text-xl font-bold text-white">{manualForm.title ? 'Edit Workout' : 'Add Workout'}</h3>
                                <button onClick={() => setShowManualModal(false)} className="text-zinc-400 hover:text-white"><X size={24} /></button>
                            </div>
                            <div className="space-y-4">
                                <div>
                                    <label className="text-xs text-zinc-500 uppercase font-bold tracking-wider mb-2 block">Title</label>
                                    <input
                                        value={manualForm.title}
                                        onChange={e => setManualForm({ ...manualForm, title: e.target.value })}
                                        placeholder="e.g. Leg Day"
                                        className="w-full bg-black border border-zinc-700 p-4 rounded-xl text-white focus:border-[#ccf303] outline-none"
                                    />
                                </div>
                                <div>
                                    <label className="text-xs text-zinc-500 uppercase font-bold tracking-wider mb-2 block">Focus Area</label>
                                    <select
                                        value={manualForm.focus}
                                        onChange={e => setManualForm({ ...manualForm, focus: e.target.value })}
                                        className="w-full bg-black border border-zinc-700 p-4 rounded-xl text-white focus:border-[#ccf303] outline-none appearance-none"
                                    >
                                        <option>Full Body</option>
                                        <option>Upper Body</option>
                                        <option>Lower Body</option>
                                        <option>Cardio</option>
                                        <option>Core</option>
                                        <option>Custom Split</option>
                                    </select>
                                </div>
                                <div>
                                    <div className="flex justify-between items-center mb-2">
                                        <label className="text-xs text-zinc-500 uppercase font-bold tracking-wider">Exercises</label>
                                        <button onClick={() => openExercisePicker((ex) => setManualForm(prev => ({ ...prev, exercises: [...prev.exercises, ex] })))} className="text-xs text-[#ccf303] font-bold">+ Add</button>
                                    </div>
                                    <div className="space-y-2">
                                        {manualForm.exercises.map((ex, i) => (
                                            <div key={i} className="flex justify-between items-center bg-zinc-800 p-3 rounded-xl">
                                                <span className="text-sm text-white">{ex}</span>
                                                <button onClick={() => setManualForm(prev => ({ ...prev, exercises: prev.exercises.filter((_, idx) => idx !== i) }))} className="text-zinc-500 hover:text-red-500"><X size={14} /></button>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                                <button onClick={saveManualWorkout} className="w-full bg-[#ccf303] text-black font-bold py-4 rounded-xl hover:brightness-110 mt-2">Save Workout</button>
                            </div>
                        </div>
                    </div>
                )}

                {/* Shopping List Modal */}
                {showShoppingList && (
                    <div className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center bg-black/90 backdrop-blur-lg p-4 animate-fade-in">
                        <div className="bg-zinc-900 w-full max-w-sm max-h-[85vh] flex flex-col rounded-3xl border border-zinc-700 shadow-2xl overflow-hidden">
                            <div className="p-6 border-b border-zinc-800 flex justify-between items-center">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-xl bg-green-500/10 flex items-center justify-center">
                                        <ShoppingBag size={20} className="text-green-500" />
                                    </div>
                                    <h3 className="text-lg font-bold text-white">Shopping List</h3>
                                </div>
                                <button onClick={() => setShowShoppingList(false)} className="text-zinc-400 hover:text-white"><X size={20} /></button>
                            </div>

                            <div className="flex-1 overflow-y-auto p-4">
                                {loading ? (
                                    <div className="flex flex-col items-center justify-center py-12">
                                        <Loader2 size={32} className="text-[#ccf303] animate-spin mb-4" />
                                        <p className="text-zinc-500 text-sm">Generating list based on your diet...</p>
                                    </div>
                                ) : shoppingItems.length === 0 ? (
                                    <div className="text-center py-12 text-zinc-500">
                                        <ShoppingBag size={48} className="mx-auto mb-4 opacity-50" />
                                        <p>Your list is empty.</p>
                                        <button onClick={openShoppingList} className="text-[#ccf303] font-bold text-sm mt-2 hover:underline">Regenerate</button>
                                    </div>
                                ) : (
                                    <div className="space-y-2">
                                        {shoppingItems.map((item, i) => (
                                            <div key={i} onClick={() => toggleShoppingItem(i)} className={`flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-all ${item.checked ? 'bg-zinc-900 opacity-50' : 'bg-zinc-800/50 hover:bg-zinc-800'}`}>
                                                <div className={`w-5 h-5 rounded border flex items-center justify-center transition-colors ${item.checked ? 'bg-green-500 border-green-500' : 'border-zinc-600'}`}>
                                                    {item.checked && <Check size={14} className="text-black" />}
                                                </div>
                                                <span className={`text-sm ${item.checked ? 'text-zinc-500 line-through' : 'text-white'}`}>{item.name}</span>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>

                            <div className="p-4 border-t border-zinc-800 bg-zinc-900/50">
                                <button className="w-full py-3 bg-zinc-800 hover:bg-zinc-700 text-white font-bold rounded-xl flex items-center justify-center gap-2 transition-colors">
                                    <Share2 size={18} /> Share List
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {/* Water Tracker Modal */}
                {showWaterTracker && (
                    <div className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center bg-black/90 backdrop-blur-lg p-4 animate-fade-in">
                        <div className="bg-zinc-900 w-full max-w-sm max-h-[80vh] flex flex-col rounded-3xl border border-zinc-700 shadow-2xl overflow-hidden">
                            {/* Header */}
                            <div className="p-6 border-b border-zinc-800">
                                <div className="flex justify-between items-center mb-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-12 h-12 rounded-2xl bg-cyan-400/10 flex items-center justify-center">
                                            <Droplets size={24} className="text-cyan-400" />
                                        </div>
                                        <div>
                                            <h3 className="text-xl font-bold text-white">Water Tracker</h3>
                                            <p className="text-xs text-zinc-500">Daily Hydration</p>
                                        </div>
                                    </div>
                                    <button onClick={() => setShowWaterTracker(false)} className="text-zinc-400 hover:text-white transition-colors">
                                        <X size={24} />
                                    </button>
                                </div>

                                {/* Progress Circle */}
                                <div className="flex items-center justify-center mb-4">
                                    <div className="relative w-32 h-32">
                                        <svg className="w-full h-full -rotate-90">
                                            <circle cx="64" cy="64" r="56" fill="none" stroke="currentColor" strokeWidth="8" className="text-zinc-800" />
                                            <circle
                                                cx="64" cy="64" r="56" fill="none" stroke="currentColor" strokeWidth="8"
                                                className="text-cyan-400 transition-all duration-500"
                                                strokeDasharray={`${2 * Math.PI * 56}`}
                                                strokeDashoffset={`${2 * Math.PI * 56 * (1 - waterProgress / 100)}`}
                                                strokeLinecap="round"
                                            />
                                        </svg>
                                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                                            <span className="text-3xl font-bold text-white">{(todayWaterIntake / 1000).toFixed(1)}</span>
                                            <span className="text-xs text-zinc-500">of {(waterGoal / 1000).toFixed(1)}L</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Quick Add Buttons */}
                                <div className="grid grid-cols-4 gap-2">
                                    <button onClick={() => addWater(200)} className="py-3 bg-zinc-800 hover:bg-cyan-400/20 border border-zinc-700 hover:border-cyan-400 rounded-xl text-white text-xs font-bold transition-all">200ml</button>
                                    <button onClick={() => addWater(300)} className="py-3 bg-zinc-800 hover:bg-cyan-400/20 border border-zinc-700 hover:border-cyan-400 rounded-xl text-white text-xs font-bold transition-all">300ml</button>
                                    <button onClick={() => addWater(500)} className="py-3 bg-zinc-800 hover:bg-cyan-400/20 border border-zinc-700 hover:border-cyan-400 rounded-xl text-white text-xs font-bold transition-all">500ml</button>
                                    <button
                                        onClick={() => {
                                            const amount = prompt('Enter amount in ml:', '250');
                                            if (amount && !isNaN(Number(amount))) addWater(Number(amount));
                                        }}
                                        className="py-3 bg-[#ccf303] hover:bg-[#ccf303]/90 rounded-xl text-black text-xs font-bold transition-all flex items-center justify-center gap-1"
                                    >
                                        <Plus size={14} /> Custom
                                    </button>
                                </div>
                            </div>

                            {/* History */}
                            <div className="flex-1 overflow-y-auto p-4">
                                <div className="flex justify-between items-center mb-3">
                                    <h4 className="text-sm font-bold text-white uppercase tracking-wider">Today's History</h4>
                                    <button
                                        onClick={() => {
                                            const newGoal = prompt('Set daily goal (in Liters):', (waterGoal / 1000).toString());
                                            if (newGoal && !isNaN(Number(newGoal))) updateWaterGoal(Number(newGoal) * 1000);
                                        }}
                                        className="text-xs text-cyan-400 hover:text-cyan-300 flex items-center gap-1"
                                    >
                                        <Settings size={12} /> Goal
                                    </button>
                                </div>

                                {todayWaterLogs.length === 0 ? (
                                    <div className="text-center py-8">
                                        <Droplets size={32} className="mx-auto text-zinc-700 mb-2" />
                                        <p className="text-sm text-zinc-500">No water logged yet today</p>
                                    </div>
                                ) : (
                                    <div className="space-y-2">
                                        {todayWaterLogs.slice().reverse().map(log => (
                                            <div key={log.id} className="flex items-center justify-between bg-zinc-800/50 p-3 rounded-xl group hover:bg-zinc-800 transition-colors">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-10 h-10 rounded-full bg-cyan-400/10 flex items-center justify-center">
                                                        <Droplets size={16} className="text-cyan-400" />
                                                    </div>
                                                    <div>
                                                        <p className="text-white font-medium text-sm">{log.amount}ml</p>
                                                        <p className="text-xs text-zinc-500">{log.time}</p>
                                                    </div>
                                                </div>
                                                <button
                                                    onClick={() => deleteWaterLog(log.id)}
                                                    className="opacity-0 group-hover:opacity-100 text-zinc-500 hover:text-red-500 transition-all"
                                                >
                                                    <Trash2 size={16} />
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>

                            {/* Footer Stats */}
                            <div className="p-4 border-t border-zinc-800 bg-zinc-900/50">
                                <div className="grid grid-cols-3 gap-4">
                                    <div className="text-center">
                                        <p className="text-xs text-zinc-500 mb-1">Total</p>
                                        <p className="text-lg font-bold text-white">{todayWaterLogs.length}</p>
                                        <p className="text-xs text-zinc-500">drinks</p>
                                    </div>
                                    <div className="text-center">
                                        <p className="text-xs text-zinc-500 mb-1">Average</p>
                                        <p className="text-lg font-bold text-white">{todayWaterLogs.length > 0 ? Math.round(todayWaterIntake / todayWaterLogs.length) : 0}</p>
                                        <p className="text-xs text-zinc-500">ml/drink</p>
                                    </div>
                                    <div className="text-center">
                                        <p className="text-xs text-zinc-500 mb-1">Left</p>
                                        <p className="text-lg font-bold text-cyan-400">{Math.max(0, (waterGoal - todayWaterIntake) / 1000).toFixed(1)}</p>
                                        <p className="text-xs text-zinc-500">Liters</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Zone Explorer Modal */}
                {selectedZone && (
                    <div className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center bg-black/90 backdrop-blur-lg p-4 animate-fade-in">
                        <div className="bg-zinc-900 w-full max-w-sm max-h-[80vh] flex flex-col rounded-3xl border border-zinc-700 shadow-2xl overflow-hidden">
                            <div className="p-6 border-b border-zinc-800">
                                <div className="flex justify-between items-center mb-4">
                                    <div className="flex items-center gap-3">
                                        <div className={`w-12 h-12 rounded-2xl ${selectedZone.color} flex items-center justify-center`}>
                                            <Dumbbell size={24} className="text-white" />
                                        </div>
                                        <div>
                                            <h3 className="text-xl font-bold text-white">{selectedZone.name}</h3>
                                            <p className="text-xs text-zinc-500">{selectedZone.count}</p>
                                        </div>
                                    </div>
                                    <button onClick={() => setSelectedZone(null)} className="text-zinc-400 hover:text-white transition-colors">
                                        <X size={24} />
                                    </button>
                                </div>
                            </div>
                            <div className="flex-1 overflow-y-auto p-4">
                                <div className="space-y-2">
                                    {EXERCISE_DB.filter(ex => ex.target?.toLowerCase().includes(selectedZone.id.toLowerCase())).map(ex => (
                                        <button
                                            key={ex.id}
                                            onClick={() => {
                                                openExerciseDetail(ex.name);
                                                setSelectedZone(null);
                                            }}
                                            className="w-full bg-zinc-800/50 hover:bg-zinc-800 p-4 rounded-xl text-left transition-all flex items-center justify-between group"
                                        >
                                            <div className="flex-1">
                                                <p className="text-white font-bold text-sm">{ex.name}</p>
                                                <p className="text-xs text-zinc-500">Target: {ex.target}</p>
                                            </div>
                                            <ChevronRight size={16} className="text-zinc-600 group-hover:text-[#ccf303] transition-colors" />
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Exercise Detail Modal */}
                {viewingExercise && (
                    <div className="fixed inset-0 z-[75] flex items-end sm:items-center justify-center bg-black/90 backdrop-blur-lg p-4 animate-fade-in">
                        <div className="bg-zinc-900 w-full max-w-md max-h-[85vh] flex flex-col rounded-3xl border border-zinc-700 shadow-2xl overflow-hidden">
                            <div className="relative">
                                <button
                                    onClick={() => setViewingExercise(null)}
                                    className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center text-white hover:bg-black/70 transition-all"
                                >
                                    <X size={20} />
                                </button>
                                {exerciseInfoCache[viewingExercise]?.image ? (
                                    <img src={exerciseInfoCache[viewingExercise].image} alt={viewingExercise} className="w-full h-48 object-cover" />
                                ) : (
                                    <div className="w-full h-48 bg-gradient-to-br from-zinc-800 to-zinc-900 flex items-center justify-center">
                                        <Dumbbell size={48} className="text-zinc-700" />
                                    </div>
                                )}
                            </div>

                            <div className="flex-1 overflow-y-auto p-6">
                                <h3 className="text-2xl font-bold text-white mb-2">{viewingExercise}</h3>

                                {infoLoading ? (
                                    <div className="flex flex-col items-center justify-center py-12">
                                        <Loader2 size={32} className="text-[#ccf303] animate-spin mb-4" />
                                        <p className="text-zinc-500 text-sm">Loading exercise details...</p>
                                    </div>
                                ) : exerciseInfoCache[viewingExercise] ? (
                                    <div className="space-y-4">
                                        <div className="flex gap-2">
                                            <span className="px-3 py-1 bg-[#ccf303]/10 border border-[#ccf303]/30 rounded-full text-[#ccf303] text-xs font-bold">
                                                {exerciseInfoCache[viewingExercise].difficulty || 'Intermediate'}
                                            </span>
                                            {exerciseInfoCache[viewingExercise].targetMuscles?.map((m: string) => (
                                                <span key={m} className="px-3 py-1 bg-zinc-800 rounded-full text-zinc-400 text-xs">{m}</span>
                                            ))}
                                        </div>

                                        <div>
                                            <p className="text-zinc-400 text-sm leading-relaxed">{exerciseInfoCache[viewingExercise].description}</p>
                                        </div>

                                        <div>
                                            <h4 className="text-white font-bold mb-3 flex items-center gap-2">
                                                <List size={16} className="text-[#ccf303]" />
                                                Step-by-Step Instructions
                                            </h4>
                                            <div className="space-y-2">
                                                {exerciseInfoCache[viewingExercise].steps?.map((step: string, i: number) => (
                                                    <div key={i} className="flex gap-3">
                                                        <span className="flex-shrink-0 w-6 h-6 rounded-full bg-[#ccf303] text-black flex items-center justify-center text-xs font-bold">
                                                            {i + 1}
                                                        </span>
                                                        <p className="text-zinc-400 text-sm pt-0.5">{step}</p>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>

                                        {exerciseInfoCache[viewingExercise].tips && exerciseInfoCache[viewingExercise].tips.length > 0 && (
                                            <div className="bg-zinc-800/50 p-4 rounded-xl border border-zinc-700">
                                                <h4 className="text-white font-bold mb-2 flex items-center gap-2">
                                                    <Sparkles size={16} className="text-[#ccf303]" />
                                                    Pro Tips
                                                </h4>
                                                <ul className="space-y-1">
                                                    {exerciseInfoCache[viewingExercise].tips.map((tip: string, i: number) => (
                                                        <li key={i} className="text-zinc-400 text-xs flex items-start gap-2">
                                                            <span className="text-[#ccf303] mt-1">•</span>
                                                            <span>{tip}</span>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                        )}

                                        {exerciseInfoCache[viewingExercise].commonMistakes && exerciseInfoCache[viewingExercise].commonMistakes.length > 0 && (
                                            <div className="bg-red-500/10 p-4 rounded-xl border border-red-500/30">
                                                <h4 className="text-white font-bold mb-2 flex items-center gap-2">
                                                    <AlertTriangle size={16} className="text-red-500" />
                                                    Common Mistakes to Avoid
                                                </h4>
                                                <ul className="space-y-1">
                                                    {exerciseInfoCache[viewingExercise].commonMistakes.map((mistake: string, i: number) => (
                                                        <li key={i} className="text-zinc-400 text-xs flex items-start gap-2">
                                                            <span className="text-red-500 mt-1">⚠</span>
                                                            <span>{mistake}</span>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                        )}

                                        {exerciseInfoCache[viewingExercise].videoSearchQuery && (
                                            <a
                                                href={`https://www.youtube.com/results?search_query=${encodeURIComponent(exerciseInfoCache[viewingExercise].videoSearchQuery)}`}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="block w-full py-3 bg-red-600 hover:bg-red-700 text-white font-bold rounded-xl transition-all flex items-center justify-center gap-2"
                                            >
                                                <Youtube size={20} />
                                                Watch Tutorial Videos
                                            </a>
                                        )}
                                    </div>
                                ) : (
                                    <button
                                        onClick={() => fetchExerciseDetails(viewingExercise)}
                                        className="w-full py-3 bg-[#ccf303] text-black font-bold rounded-xl hover:brightness-110 flex items-center justify-center gap-2"
                                    >
                                        <Info size={18} />
                                        Load AI Details
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>
                )}

                {/* Active Workout Session Modal */}
                {activeSession && (
                    <div className="fixed inset-0 z-[80] bg-black flex flex-col">
                        {/* Rest Timer Overlay */}
                        {isResting && (
                            <div className="absolute inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center">
                                <div className="text-center">
                                    <div className="w-48 h-48 rounded-full border-8 border-zinc-800 flex items-center justify-center mb-4 relative">
                                        <div className="absolute inset-0 rounded-full border-8 border-[#ccf303] border-t-transparent animate-pulse"></div>
                                        <div className="text-center z-10">
                                            <p className="text-6xl font-bold text-white">{restTimer}</p>
                                            <p className="text-sm text-zinc-500 uppercase tracking-wider">Rest Time</p>
                                        </div>
                                    </div>
                                    <button
                                        onClick={() => { setIsResting(false); setRestTimer(0); }}
                                        className="px-6 py-3 bg-[#ccf303] text-black font-bold rounded-xl hover:brightness-110"
                                    >
                                        Skip Rest
                                    </button>
                                </div>
                            </div>
                        )}

                        <div className="p-6 border-b border-zinc-800">
                            <div className="flex justify-between items-center mb-4">
                                <div>
                                    <h3 className="text-2xl font-bold text-white">{activeSession.workout.title}</h3>
                                    <p className="text-sm text-zinc-500">{activeSession.workout.focus}</p>
                                </div>
                                <button onClick={finishSession} className="text-zinc-400 hover:text-red-500 transition-colors">
                                    <StopCircle size={32} />
                                </button>
                            </div>

                            <div className="flex gap-4">
                                <div className="flex-1 bg-zinc-900 p-4 rounded-2xl text-center">
                                    <p className="text-xs text-zinc-500 uppercase mb-1">Time</p>
                                    <p className="text-3xl font-bold text-[#ccf303]">
                                        {Math.floor(activeSession.elapsed / 60)}:{String(activeSession.elapsed % 60).padStart(2, '0')}
                                    </p>
                                </div>
                                <div className="flex-1 bg-zinc-900 p-4 rounded-2xl text-center">
                                    <p className="text-xs text-zinc-500 uppercase mb-1">Progress</p>
                                    <p className="text-3xl font-bold text-white">
                                        {sessionChecks.size}/{activeSession.workout.exercises.length}
                                    </p>
                                </div>
                                <div className="flex-1 bg-zinc-900 p-4 rounded-2xl text-center">
                                    <p className="text-xs text-zinc-500 uppercase mb-1">Est. Cal</p>
                                    <p className="text-3xl font-bold text-white">
                                        {Math.ceil(activeSession.elapsed / 60) * 7}
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="flex-1 overflow-y-auto p-6">
                            <h4 className="text-sm font-bold text-zinc-500 uppercase tracking-wider mb-4">Exercise Checklist</h4>
                            <div className="space-y-4">
                                {activeSession.workout.exercises.map((ex, i) => {
                                    const isDone = sessionChecks.has(ex);
                                    const sets = exerciseSets[ex] || [];
                                    return (
                                        <div key={i} className={`bg-zinc-900 p-4 rounded-2xl border ${currentExerciseIndex === i ? 'border-[#ccf303]' : 'border-zinc-800'}`}>
                                            <div className="flex items-start gap-4 mb-3">
                                                <button
                                                    onClick={() => toggleSessionCheck(ex)}
                                                    className={`flex-shrink-0 w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all ${isDone ? 'bg-[#ccf303] border-[#ccf303]' : 'border-zinc-700 hover:border-[#ccf303]'
                                                        }`}
                                                >
                                                    {isDone && <Check size={18} className="text-black" />}
                                                </button>
                                                <div className="flex-1">
                                                    <p className={`font-bold text-lg ${isDone ? 'line-through text-zinc-600' : 'text-white'}`}>{ex}</p>
                                                    {sets.length > 0 && (
                                                        <div className="mt-2 space-y-1">
                                                            {sets.map((set, idx) => (
                                                                <div key={idx} className="text-xs text-zinc-500 flex items-center gap-2">
                                                                    <span className="w-6 h-6 rounded-full bg-[#ccf303]/10 text-[#ccf303] flex items-center justify-center font-bold">{idx + 1}</span>
                                                                    <span>{set.reps} reps × {set.weight}kg</span>
                                                                </div>
                                                            ))}
                                                        </div>
                                                    )}
                                                </div>
                                                <button
                                                    onClick={() => openExerciseDetail(ex)}
                                                    className="flex-shrink-0 w-10 h-10 rounded-full bg-zinc-800 hover:bg-zinc-700 flex items-center justify-center text-zinc-500 hover:text-[#ccf303] transition-all"
                                                >
                                                    <Info size={18} />
                                                </button>
                                            </div>

                                            {!isDone && currentExerciseIndex === i && (
                                                <div className="border-t border-zinc-800 pt-3 space-y-2">
                                                    <div className="grid grid-cols-2 gap-2">
                                                        <input
                                                            type="number"
                                                            placeholder="Reps"
                                                            className="bg-zinc-800 border border-zinc-700 rounded-xl px-3 py-2 text-white text-sm focus:border-[#ccf303] outline-none"
                                                            id={`reps-${i}`}
                                                        />
                                                        <input
                                                            type="number"
                                                            placeholder="Weight (kg)"
                                                            className="bg-zinc-800 border border-zinc-700 rounded-xl px-3 py-2 text-white text-sm focus:border-[#ccf303] outline-none"
                                                            id={`weight-${i}`}
                                                        />
                                                    </div>
                                                    <div className="flex gap-2">
                                                        <button
                                                            onClick={() => {
                                                                const reps = parseInt((document.getElementById(`reps-${i}`) as HTMLInputElement)?.value || '0');
                                                                const weight = parseFloat((document.getElementById(`weight-${i}`) as HTMLInputElement)?.value || '0');
                                                                if (reps > 0) {
                                                                    addSet(ex, reps, weight);
                                                                    (document.getElementById(`reps-${i}`) as HTMLInputElement).value = '';
                                                                    (document.getElementById(`weight-${i}`) as HTMLInputElement).value = '';
                                                                }
                                                            }}
                                                            className="flex-1 py-2 bg-[#ccf303] text-black font-bold rounded-xl hover:brightness-110 text-sm"
                                                        >
                                                            Log Set
                                                        </button>
                                                        <button
                                                            onClick={() => startRestTimer(60)}
                                                            className="px-4 py-2 bg-zinc-800 text-zinc-300 font-bold rounded-xl hover:bg-zinc-700 text-sm border border-zinc-700"
                                                        >
                                                            Rest 1m
                                                        </button>
                                                        <button
                                                            onClick={() => startRestTimer(90)}
                                                            className="px-4 py-2 bg-zinc-800 text-zinc-300 font-bold rounded-xl hover:bg-zinc-700 text-sm border border-zinc-700"
                                                        >
                                                            Rest 1.5m
                                                        </button>
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    );
                                })}
                            </div>
                        </div>

                        <div className="p-6 border-t border-zinc-800">
                            <button
                                onClick={finishSession}
                                className="w-full py-4 bg-[#ccf303] text-black font-bold rounded-xl hover:brightness-110 flex items-center justify-center gap-2"
                            >
                                <Check size={20} />
                                Finish Workout
                            </button>
                        </div>
                    </div>
                )}

                {/* Exercise Picker Modal */}
                {showExercisePicker && (
                    <div className="fixed inset-0 z-[80] flex items-end sm:items-center justify-center bg-black/90 backdrop-blur-lg p-4 animate-fade-in">
                        <div className="bg-zinc-900 w-full max-w-sm h-[70vh] flex flex-col rounded-3xl border border-zinc-700 shadow-2xl">
                            <div className="p-4 border-b border-zinc-800 flex justify-between items-center">
                                <h3 className="text-lg font-bold text-white">Select Exercise</h3>
                                <button onClick={() => setShowExercisePicker(false)} className="text-zinc-400 hover:text-white"><X size={20} /></button>
                            </div>
                            <div className="p-4 border-b border-zinc-800">
                                <div className="bg-black border border-zinc-800 rounded-xl flex items-center px-3 py-2">
                                    <Search size={16} className="text-zinc-500 mr-2" />
                                    <input
                                        value={exerciseSearch}
                                        onChange={e => setExerciseSearch(e.target.value)}
                                        placeholder="Search..."
                                        className="bg-transparent w-full text-white text-sm outline-none placeholder:text-zinc-600"
                                    />
                                </div>
                            </div>
                            <div className="flex-1 overflow-y-auto p-2">
                                {EXERCISE_DB.filter(ex => ex.name.toLowerCase().includes(exerciseSearch.toLowerCase())).map(ex => (
                                    <button
                                        key={ex.id}
                                        onClick={() => { onExerciseSelect(ex.name); setShowExercisePicker(false); }}
                                        className="w-full text-left p-3 hover:bg-zinc-800 rounded-xl flex justify-between items-center group transition-colors"
                                    >
                                        <div>
                                            <div className="text-white font-medium text-sm">{ex.name}</div>
                                            <div className="text-xs text-zinc-500">{ex.target}</div>
                                        </div>
                                        <Plus size={16} className="text-zinc-600 group-hover:text-[#ccf303]" />
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

const container = document.getElementById('app');
if (container) {
    const root = createRoot(container);
    root.render(
        <ApiKeyGate>
            <App />
        </ApiKeyGate>
    );
}