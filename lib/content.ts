export const steps = [
  {
    id: "choose",
    number: "01",
    title: "Choose your habits",
    description:
      "Pick the daily routines you want to build and decide which ones to keep front and center.",
  },
  {
    id: "complete",
    number: "02",
    title: "Complete your goals",
    description:
      "Every habit you complete earns XP, keeps your streak alive, and brings new rewards closer.",
  },
  {
    id: "care",
    number: "03",
    title: "Care for your pet",
    description:
      "Your companion grows, evolves, and gets happier as you keep showing up for your habits.",
  },
] as const;

export const mechanics = [
  {
    id: "xp",
    title: "Experience (XP)",
    description:
      "Every completed goal will earn XP to help your companion grow.",
  },
  {
    id: "streaks",
    title: "Daily streaks",
    description:
      "Consecutive days keep the flame alive and bring little surprises along the way.",
  },
  {
    id: "happiness",
    title: "Happiness",
    description:
      "Your consistency shows in their smile—good habits make them happier.",
  },
  {
    id: "energy",
    title: "Energy",
    description:
      "Hitting your goals gives them energy to play, explore, and keep you company.",
  },
  {
    id: "levels",
    title: "Levels & evolution",
    description:
      "They'll level up alongside you and unlock new stages along the way.",
  },
  {
    id: "rewards",
    title: "Rewards & accessories",
    description:
      "You'll be able to unlock special looks and accessories to make them your own.",
  },
] as const;

export const features = [
  {
    id: "tracking",
    title: "Habit tracking",
    description:
      "You'll be able to check off daily habits and see your progress at a glance. Clear, simple, and no spreadsheets required.",
  },
  {
    id: "companion",
    title: "Your virtual pet",
    description:
      "A companion that grows with you: the more you care for your habits, the happier and stronger they get.",
  },
  {
    id: "streaks",
    title: "Streaks & rewards",
    description:
      "Consistency pays off. Keep your streak going and unlock little treasures for your pet.",
  },
  {
    id: "progress",
    title: "Visual progress",
    description:
      "Your wins and progress will be easy to see, so you never lose sight of everything you've already built.",
  },
  {
    id: "goals",
    title: "Custom goals",
    description:
      "You'll shape a routine that fits your life—you pick the habits and set the pace.",
  },
] as const;
