export type LessonStatus = 'locked' | 'available' | 'completed' | 'review';
export type DiscussionStatus = 'not_started' | 'in_progress' | 'completed';

export interface Lesson {
  id: number;
  title: string;
  description: string;
  status: LessonStatus;
  ageGroup: string;
  emoji: string;
  category: string;
  videoUrl?: string;
  discussionStatus: DiscussionStatus;
}

export interface Student {
  id: number;
  name: string;
  avatar: string;
  age: number;
  progress: number;
  lessonsCompleted: number;
  totalLessons: number;
  lastActive: string;
  needsAttention: boolean;
  strengths: string[];
  areasToImprove: string[];
  discussionStats?: { completed: number; inProgress: number; notStarted: number };
}

export interface ChatMessage {
  id: number;
  sender: 'bot' | 'student';
  text: string;
  type?: 'correct' | 'incorrect' | 'hint' | 'normal';
}

export interface LessonStep {
  title: string;
  content: string;
  illustration: string;
}

export const lessons: Lesson[] = [
  { id: 1, title: "Being Kind to Others", description: "Learn why kindness makes the world better", status: 'completed', ageGroup: '5-8', emoji: '💖', category: 'Values', videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4', discussionStatus: 'completed' },
  { id: 2, title: "Telling the Truth", description: "Why honesty is always the best choice", status: 'completed', ageGroup: '5-8', emoji: '🌟', category: 'Values', videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4', discussionStatus: 'completed' },
  { id: 3, title: "Safe Online Habits", description: "How to stay safe on the internet", status: 'completed', ageGroup: '8-12', emoji: '🛡️', category: 'Safety', videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4', discussionStatus: 'completed' },
  { id: 4, title: "Respecting Differences", description: "Celebrating what makes us unique", status: 'available', ageGroup: '8-12', emoji: '🌈', category: 'Social', videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4', discussionStatus: 'not_started' },
  { id: 5, title: "Saying No to Bullying", description: "Standing up for yourself and others", status: 'locked', ageGroup: '8-12', emoji: '💪', category: 'Social', videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4', discussionStatus: 'not_started' },
  { id: 6, title: "Road Safety Rules", description: "How to be safe on the road", status: 'locked', ageGroup: '5-8', emoji: '🚦', category: 'Safety', videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4', discussionStatus: 'not_started' },
  { id: 7, title: "Sharing & Caring", description: "The joy of helping others", status: 'locked', ageGroup: '5-8', emoji: '🤝', category: 'Values', videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4', discussionStatus: 'not_started' },
  { id: 8, title: "Dealing with Emotions", description: "Understanding and managing your feelings", status: 'locked', ageGroup: '12-17', emoji: '🧠', category: 'Wellbeing', videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4', discussionStatus: 'not_started' },
  { id: 9, title: "Digital Citizenship", description: "Being responsible online", status: 'locked', ageGroup: '12-17', emoji: '📱', category: 'Safety', videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4', discussionStatus: 'not_started' },
  { id: 10, title: "Building Friendships", description: "Making and keeping good friends", status: 'locked', ageGroup: '8-12', emoji: '👫', category: 'Social', videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4', discussionStatus: 'not_started' },
];

export const students: Student[] = [
  { id: 1, name: "Aisha M.", avatar: "🧕", age: 10, progress: 72, lessonsCompleted: 5, totalLessons: 10, lastActive: "2 hours ago", needsAttention: false, strengths: ["Kindness", "Honesty"], areasToImprove: ["Online Safety"], discussionStats: { completed: 3, inProgress: 1, notStarted: 1 } },
  { id: 2, name: "Omar K.", avatar: "👦", age: 8, progress: 45, lessonsCompleted: 3, totalLessons: 10, lastActive: "1 day ago", needsAttention: true, strengths: ["Sharing"], areasToImprove: ["Road Safety", "Emotions"], discussionStats: { completed: 2, inProgress: 0, notStarted: 1 } },
  { id: 3, name: "Fatima A.", avatar: "👧", age: 12, progress: 90, lessonsCompleted: 8, totalLessons: 10, lastActive: "30 min ago", needsAttention: false, strengths: ["All Areas"], areasToImprove: [], discussionStats: { completed: 8, inProgress: 0, notStarted: 0 } },
  { id: 4, name: "Yusuf B.", avatar: "🧒", age: 7, progress: 30, lessonsCompleted: 2, totalLessons: 10, lastActive: "3 days ago", needsAttention: true, strengths: ["Kindness"], areasToImprove: ["Honesty", "Safety"], discussionStats: { completed: 1, inProgress: 1, notStarted: 0 } },
  { id: 5, name: "Layla S.", avatar: "👩", age: 15, progress: 60, lessonsCompleted: 4, totalLessons: 10, lastActive: "5 hours ago", needsAttention: false, strengths: ["Digital Citizenship"], areasToImprove: ["Emotions"], discussionStats: { completed: 3, inProgress: 0, notStarted: 1 } },
];

export const chatMessages: ChatMessage[] = [
  { id: 1, sender: 'bot', text: "Hi there! 🌟 Let's talk about what you learned in 'Respecting Differences'. Are you ready?", type: 'normal' },
  { id: 2, sender: 'student', text: "Yes, I'm ready!", type: 'normal' },
  { id: 3, sender: 'bot', text: "Great! Here's a question: If a new student joins your class and they speak a different language, what would you do?", type: 'normal' },
  { id: 4, sender: 'student', text: "I would try to be friendly and help them feel welcome!", type: 'correct' },
  { id: 5, sender: 'bot', text: "That's a wonderful answer! 🎉 Being welcoming helps everyone feel safe and happy.", type: 'correct' },
  { id: 6, sender: 'bot', text: "Next question: Why is it important to respect people who look or think differently from us?", type: 'normal' },
];

export const discussionPrompts: Record<number, ChatMessage[]> = {
  4: [
    { id: 1, sender: 'bot', text: "Welcome to the discussion! 🌈 Let's reflect on what you learned about Respecting Differences.", type: 'normal' },
    { id: 2, sender: 'bot', text: "Can you think of a time when someone was different from you? How did you react?", type: 'normal' },
  ],
  1: [
    { id: 1, sender: 'bot', text: "Let's discuss kindness! 💖 Why do you think being kind is important?", type: 'normal' },
  ],
};

export const discussionBotReplies = [
  "That's a really thoughtful answer! 🌟 You're showing great understanding.",
  "I love how you think about that! 💖 Keep reflecting on these ideas.",
  "Wonderful insight! 🎉 You're growing so much in your understanding.",
  "That's very mature thinking! 🧠 You're making great connections.",
  "Great point! 🌈 Sharing your thoughts helps everyone learn together.",
];

export const lessonContents: Record<number, { title: string; ageGroup: string; emoji: string; steps: LessonStep[] }> = {
  1: {
    title: "Being Kind to Others",
    ageGroup: "5-8",
    emoji: "💖",
    steps: [
      { title: "What is Kindness?", content: "Kindness means being friendly, generous, and considerate to others. It's like spreading sunshine wherever you go!", illustration: "☀️" },
      { title: "Small Acts Matter", content: "Even small things like smiling at someone, sharing your toys, or saying 'thank you' can make someone's whole day better.", illustration: "😊" },
      { title: "Kindness Chain", content: "When you're kind to someone, they often feel inspired to be kind to someone else. One act of kindness can start a whole chain!", illustration: "🔗" },
    ],
  },
  4: {
    title: "Respecting Differences",
    ageGroup: "8-12",
    emoji: "🌈",
    steps: [
      { title: "What Makes Us Special", content: "Every person in the world is unique! We all have different backgrounds, cultures, languages, and abilities. These differences make our world colorful and interesting.", illustration: "🌍" },
      { title: "Why Respect Matters", content: "When we respect others, we create a safe space where everyone can be themselves. Imagine how you would feel if someone made fun of something special about you.", illustration: "💖" },
      { title: "How to Show Respect", content: "Listen when others speak. Ask questions to learn. Never make fun of differences. Stand up for others when they're treated unfairly.", illustration: "🤝" },
      { title: "Celebration Time!", content: "Our differences are our superpowers! When we come together with respect, we can do amazing things as a team.", illustration: "🎉" },
    ],
  },
};

// Fallback for lessons without specific content
export const lessonContent = {
  title: "Respecting Differences",
  ageGroup: "8-12",
  emoji: "🌈",
  steps: [
    { title: "What Makes Us Special", content: "Every person in the world is unique! We all have different backgrounds, cultures, languages, and abilities. These differences make our world colorful and interesting.", illustration: "🌍" },
    { title: "Why Respect Matters", content: "When we respect others, we create a safe space where everyone can be themselves. Imagine how you would feel if someone made fun of something special about you.", illustration: "💖" },
    { title: "How to Show Respect", content: "Listen when others speak. Ask questions to learn. Never make fun of differences. Stand up for others when they're treated unfairly.", illustration: "🤝" },
    { title: "Celebration Time!", content: "Our differences are our superpowers! When we come together with respect, we can do amazing things as a team.", illustration: "🎉" },
  ],
};
