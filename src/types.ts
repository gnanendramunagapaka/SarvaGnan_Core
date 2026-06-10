export interface UserOnboarding {
  name: string;
  age: number;
  gender: string;
  occupation: string;
  location: string;
  wakeTime: string;
  sleepTime: string;
  activityLevel: 'desk-bound' | 'lightly-active' | 'moderately-active' | 'very-active';
  exerciseTime: number; // minutes
  dietType: 'Vegetarian' | 'Vegan' | 'Non-Vegetarian' | 'Eggetarian' | 'Jain' | 'Other';
  favoriteFoods: string[];
  dislikedFoods: string[];
  waterIntakeGoal: number; // Liters
  allergies: string[];
  conditions: string[]; // PCOS, Constipation, Stress, etc.
  goals: string[]; // Hair health, gut health, weight loss, etc.
  wellnessStyle: string[]; // Meditation, prayer, walking alone, etc.
  bodyCareHabits: string[]; // Hair oiling, skin care routine, etc.
  ecoCommitment: number; // 1-5
  ecoInterests: string[]; // Plastic reduction, water saving, etc.
  journeyDuration: '1-week' | '1-month' | '3-months';
}

export interface Task {
  id: string;
  domain: 'food' | 'body-care' | 'physical' | 'mental' | 'eco';
  title: string;
  description: string;
  icon: string;
  duration?: string;
  completed: boolean;
  selectedAlternative?: string;
  alternatives: {
    id: string;
    title: string;
    benefit: string;
    effort: 'Easy' | 'Medium' | 'Deep';
  }[];
}

export interface DailyPlan {
  day: number;
  phase: string;
  title: string;
  tasks: Task[];
  focusedTask: Task;
}

export interface DailyReflection {
  mood: string; // 😔 | 😕 | 😐 | 🙂 | 😊
  energy: number; // 1-10
  stress: number; // 1-10
  completedTasks: string[]; // task IDs completed as planned
  alternativeAccomplishments: { [taskId: string]: string }; // Custom text for alternatives taken or custom acts
  waterDrank: number; // Liters
  sleepQuality: number; // 1-5 stars
  notes: string;
}

export interface DomainScore {
  food: number;
  bodyCare: number;
  physical: number;
  mental: number;
  eco: number;
  overall: number;
}

export interface WeeklyData {
  days: string[]; // ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
  moods: number[]; // 1-5 values for charting
  sleep: number[]; // hours
  scores: number[]; // 0-100 overall
}

export interface AIInsight {
  id: string;
  title: string;
  category: 'gut' | 'sleep' | 'stress' | 'general';
  content: string;
  actionableTip: string;
}

export interface CoachMessage {
  id: string;
  sender: 'ai' | 'user';
  text: string;
  timestamp: string;
}

export interface MemoryCard {
  id: string;
  title: string;
  fact: string;
}
