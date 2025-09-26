import { create } from "zustand";
import { persist } from "zustand/middleware";

type Answer = {
  questionId: string;
  value: unknown;
};

type OnboardingState = {
  step: number;
  answers: Answer[];
  setStep: (step: number) => void;
  saveAnswer: (answer: Answer) => void;
  reset: () => void;
};

export const useOnboardingStore = create<OnboardingState>()(
  persist(
    (set, get) => ({
      step: 0,
      answers: [],
      setStep: (step) => set({ step }),
      saveAnswer: (answer) => {
        const answers = get().answers.filter((item) => item.questionId !== answer.questionId);
        set({ answers: [...answers, answer] });
      },
      reset: () => set({ step: 0, answers: [] }),
    }),
    {
      name: "easywealth-onboarding",
    },
  ),
);
