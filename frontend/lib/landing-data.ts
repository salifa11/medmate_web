export type FeatureIconName = "pill" | "calendar" | "file" | "chat";

export const features: {
  icon: FeatureIconName;
  title: string;
  text: string;
}[] = [
  {
    icon: "pill",
    title: "Medicine reminders",
    text: "Never miss a dose. Get gentle reminders and log what you've taken.",
  },
  {
    icon: "calendar",
    title: "Appointments",
    text: "Plan visits with your doctors and see what's coming up next.",
  },
  {
    icon: "file",
    title: "Health records",
    text: "Keep lab reports and visit summaries safe, private and easy to find.",
  },
  {
    icon: "chat",
    title: "Ask MedMate AI",
    text: "Get simple answers about your medicines and wellness, anytime.",
  },
];

export const steps = [
  {
    title: "Create your account",
    text: "Sign up in under a minute with your name, email and password.",
  },
  {
    title: "Add your care",
    text: "Bring your medicines, visits and records together in one place.",
  },
  {
    title: "Stay on track",
    text: "Follow your daily plan and let MedMate remind you when it matters.",
  },
];