"use client";

import { useLanguage } from "@/i18n/useLanguage";
import { useState } from "react";
import { useRouter } from "next/navigation";

import { WelcomeCard } from "@/components/onboarding/WelcomeCard";
import { ProgressIndicator } from "@/components/onboarding/ProgressIndicator";
import { NameForm } from "@/components/onboarding/NameForm";
import { InterestSelector } from "@/components/onboarding/InterestSelector";
import { LanguageToggle } from "@/components/language/LanguageToggle";
import type { Interest } from "@/types";
import { createChild } from "@/services/children";
import { setActiveChildId } from "@/services/session";

export default function OnboardingPage() {
  const { t } = useLanguage();
  const router = useRouter();

  const [step, setStep] = useState(1);

  const [name, setName] = useState("");

  const [interest, setInterest] = useState<Interest | null>(null);

  const [loading, setLoading] = useState(false);

  function handleNameContinue() {
    if (!name.trim()) return;

    setStep(2);
  }

  async function handleInterestContinue() {
    if (!interest) return;

    setLoading(true);

    try {
      const child = await createChild({
        name,
        interest_tag: interest,
      });

      setActiveChildId(child.id);

      router.push("/dashboard");
    } catch (error) {
      console.error(error);

      alert(t.onboarding.failed);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-background flex flex-col items-center justify-center gap-4 px-6 py-16">
      <LanguageToggle />
      <WelcomeCard
        title={t.onboarding.title}
        description={t.onboarding.intro}
      >
        <ProgressIndicator currentStep={step} totalSteps={2} />

        {step === 1 && (
          <NameForm
            value={name}
            onChange={setName}
            onContinue={handleNameContinue}
          />
        )}

        {step === 2 && (
          <InterestSelector
            selected={interest}
            onSelect={setInterest}
            onContinue={handleInterestContinue}
          />
        )}

        {loading && (
          <p className="mt-6 text-sm text-muted-foreground">
            {t.onboarding.creating}
          </p>
        )}
      </WelcomeCard>
    </main>
  );
}
