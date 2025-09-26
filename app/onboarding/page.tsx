import { OnboardingWizard } from "../../components/onboarding/wizard";

export const metadata = {
  title: "Onboarding | EasyWealth AI",
};

export default function OnboardingPage() {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-semibold text-slate-900">AI onboarding</h1>
        <p className="text-sm text-slate-600">Answer a few questions for Gemini to tailor your investing roadmap.</p>
      </div>
      <OnboardingWizard />
    </div>
  );
}
