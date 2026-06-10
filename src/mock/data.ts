import { UserOnboarding, DailyPlan, DailyReflection, DomainScore, WeeklyData, AIInsight, CoachMessage, MemoryCard } from '../types';

export const INITIAL_USER: UserOnboarding = {
  name: "Priya",
  age: 28,
  gender: "Female",
  occupation: "Marketing Professional",
  location: "Hyderabad",
  wakeTime: "06:30",
  sleepTime: "22:30",
  activityLevel: "lightly-active",
  exerciseTime: 30,
  dietType: "Vegetarian",
  favoriteFoods: ["Moong dal cheela", "Curd rice", "Idli", "Salads"],
  dislikedFoods: ["Garlic (excess)", "Spicy red chili", "Processed noodles"],
  waterIntakeGoal: 2.5,
  allergies: ["Gluten (mild sensitivity)"],
  conditions: ["Constipation", "Stress", "PCOS"],
  goals: ["Gut Health", "Stress Reduction", "Hair Health"],
  wellnessStyle: ["Prayer", "Yoga", "Mindful Walking"],
  bodyCareHabits: ["Hair oiling regularly", "Skin care basic routine"],
  ecoCommitment: 4,
  ecoInterests: ["Plastic reduction", "Reusable products", "Water saving"],
  journeyDuration: "1-month"
};

export const MOCK_INSIGHTS: AIInsight[] = [
  {
    id: "insight-1",
    title: "Gut-Sleep Synergy Detected",
    category: "gut",
    content: "Your sleep quality scores improve by up to 21% on days you avoid eating after 8:00 PM and incorporate buttermilk or curd in your dinner.",
    actionableTip: "Add 1 cup of curd or buttermilk to dinner tonight; aim to complete it 2.5 hours before your 10:30 PM bedtime."
  },
  {
    id: "insight-2",
    title: "Thursday Stress Spikes",
    category: "stress",
    content: "Your stress logs show an elevated trend every Thursday (averaging 7/10). This aligns with your calendar's afternoon team review.",
    actionableTip: "We've preemptively added a 5-minute deep breathing block right before your Thursday afternoon reviews to buffer this spike."
  },
  {
    id: "insight-3",
    title: "Eco Action and Mental Space",
    category: "general",
    content: "There is a 0.8 positive correlation between carrying a reusable mug and successfully completing your daily walk. Mindful outer-living feeds inner peace.",
    actionableTip: "Prepare your reusable bag and cup by the front door tonight to keep sustainable choices frictionless tomorrow."
  }
];

export const MOCK_DAILY_PLAN_DAY_7: DailyPlan = {
  day: 7,
  phase: "Phase 1: Foundations",
  title: "Calm Digestion & Rooted Spirit",
  tasks: [
    // 🌾 FOOD
    {
      id: "task-food-1",
      domain: "food",
      title: "Gut-Soothe Breakfast",
      description: "Moong dal cheela with custom spinach stuffings and a small cup of mint-coriander chutney.",
      icon: "🌾",
      completed: false,
      alternatives: [
        { id: "alt-food-1-1", title: "Vegetable Upma with curry leaves & grated carrot", benefit: "High fiber & easy digestion", effort: "Easy" },
        { id: "alt-food-1-2", title: "Soft steam Idlis with warm cumin rasam", benefit: "Ayurvedic digestive boost", effort: "Medium" }
      ]
    },
    {
      id: "task-food-2",
      domain: "food",
      title: "Buttermilk Digestif",
      description: "A cool glass of traditional hand-churned buttermilk (chaas) infused with roasted cumin and ginger after lunch.",
      icon: "🥛",
      completed: false,
      alternatives: [
        { id: "alt-food-2-1", title: "Warm Ginger-fennel infusion tea", benefit: "Calms vata and relieves bloating", effort: "Easy" }
      ]
    },
    {
      id: "task-food-3",
      domain: "food",
      title: "Light & Easy Fiber Dinner",
      description: "A small bowl of vegetable khichdi topped with 1 tsp ghee, served with sliced cucumber & soft curd.",
      icon: "🍲",
      completed: false,
      alternatives: [
        { id: "alt-food-3-1", title: "Warm vegetable clear soup with baked amaranth crackers", benefit: "Ultra-light digestive load before sleep", effort: "Easy" }
      ]
    },
    // 🧴 BODY CARE
    {
      id: "task-skin-1",
      domain: "body-care",
      title: "Rosewater Skin Mist & Sesame Scalp Oil",
      description: "Mist organic rosewater before applying moisturizer. Massage 5 drops of pure warm sesame oil into scalp.",
      icon: "🧴",
      completed: false,
      alternatives: [
        { id: "alt-skin-1", title: "Pure Aloe leaf gel face coat & dry comb", benefit: "Calms irritated winter skin", effort: "Easy" }
      ]
    },
    // ❤️ PHYSICAL HEALTH
    {
      id: "task-phys-1",
      domain: "physical",
      title: "Post-Lunch Solitary Stroll",
      description: "A gentle 15-minute unplugged walk around your office block. Keep your phone in your pocket.",
      icon: "🚶",
      duration: "15 min",
      completed: false,
      alternatives: [
        { id: "alt-phys-1-1", title: "A series of 5 dry Surya Namaskars", benefit: "Full-body mobilization \& joints release", effort: "Medium" },
        { id: "alt-phys-1-2", title: "Vajrasana seat for 10 minutes", benefit: "Optimal digestion direct post-meal format", effort: "Easy" }
      ]
    },
    // 🧠 MENTAL WELLNESS
    {
      id: "task-mental-1",
      domain: "mental",
      title: "Evening Candelight Prayer or Reflection",
      description: "10 minutes of quiet prayer or deep silent breathing sitting upright in your cozy space. Light a small ghee diya or candle.",
      icon: "🧘",
      duration: "10 min",
      completed: false,
      alternatives: [
        { id: "alt-mental-1-1", title: "Listening to calming Flute Music", benefit: "Soothes frantic vata nervous energy", effort: "Easy" },
        { id: "alt-mental-1-2", title: "Write down 3 things your body did beautifully today", benefit: "Builds a deep somatic gratitude loop", effort: "Easy" }
      ]
    },
    // 🌍 ECO LIVING
    {
      id: "task-eco-1",
      domain: "eco",
      title: "Zero Single-Use Plastic Bottle Day",
      description: "Refill your custom-molded copper/steel thermal bottle. Skip all plastic cups at the vendor coffee stalls.",
      icon: "🌍",
      completed: false,
      alternatives: [
        { id: "alt-eco-1-1", title: "Use a cloth bag for grocery running", benefit: "Saves raw plastic production demand", effort: "Easy" }
      ]
    }
  ],
  focusedTask: {
    id: "task-food-1",
    domain: "food",
    title: "Gut-Soothe Breakfast",
    description: "Moong dal cheela with spinach stuffing or Idli with cumin rasam. Focus on gut-rebuilding fiber.",
    icon: "🌾",
    completed: false,
    alternatives: []
  }
};

export const MOCK_YESTERDAY_SCORE: DomainScore = {
  food: 84,
  bodyCare: 75,
  physical: 90,
  mental: 92,
  eco: 95,
  overall: 87
};

export const MOCK_WEEKLY_PROGRESS: WeeklyData = {
  days: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
  moods: [4, 3, 4, 3, 5, 4, 5], // 1-5 scale mapped to emojis nicely
  sleep: [6.8, 6.2, 7.1, 6.5, 7.5, 7.8, 8.1], // hours
  scores: [78, 70, 82, 74, 85, 87, 89] // overall daily score
};

export const MOCK_ACHIEVEMENTS = [
  { id: "ach-1", title: "First Step taken", desc: "Successfully logged your initial daily reflection", icon: "🌱", earned: true },
  { id: "ach-2", title: "Hydration Alchemist", desc: "Averaged 2.2L+ of water across 7 consecutive days", icon: "💧", earned: true },
  { id: "ach-3", title: "Mindful Anchor", desc: "Completed evening prayer or music rituals for 5 days", icon: "🧘", earned: true },
  { id: "ach-4", title: "Organic Defender", desc: "Successfully avoided 15 critical single-use plastics", icon: "🌿", earned: true },
  { id: "ach-5", title: "Skin Savant", desc: "Maintained chemical-free skin protection for 10 days", icon: "🧴", earned: false },
  { id: "ach-6", title: "The Sovereign Self", desc: "Finished the complete 30-day foundations process", icon: "🌳", earned: false }
];

export const MOCK_COACH_MEMORIES: MemoryCard[] = [
  { id: "mem-1", title: "Allergy Logged", fact: "You react with mild gut inflammation to wheat/gluten." },
  { id: "mem-2", title: "Recharge Method", fact: "Prayer and listening to calming classical flute are your top stress alleviators." },
  { id: "mem-3", title: "Vata Body Type", fact: "Your gut easily feels bloated under stress; dry winds increase skin tightness." }
];

export const INITIAL_COACH_MESSAGES: CoachMessage[] = [
  {
    id: "coach-msg-1",
    sender: "ai",
    text: "Swasthaha! Good morning, Priya. I am your SarvaGnan Coach. I see you mapped Gut Health and Stress Care as your critical pillars. How is your stomach feeling right now?",
    timestamp: "2026-06-04T08:00:00Z"
  }
];
