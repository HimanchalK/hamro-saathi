"use client";

import { useLanguage } from "@/i18n/useLanguage";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

import { WelcomeCard } from "@/components/onboarding/WelcomeCard";
import { ProgressIndicator } from "@/components/onboarding/ProgressIndicator";
import { NameForm } from "@/components/onboarding/NameForm";
import { InterestSelector } from "@/components/onboarding/InterestSelector";
import { LanguageToggle } from "@/components/language/LanguageToggle";
import type { InterestTag } from "@/types";
import { createChild } from "@/services/children";
import { setActiveChildId } from "@/services/session";

export default function OnboardingPage() {
  const { t } = useLanguage();
  const router = useRouter();

  const [step, setStep] = useState(1);
  const [returning, setReturning] = useState(false);

  const [name, setName] = useState("");

  const [interest, setInterest] = useState<InterestTag | null>(null);

  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(false);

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

      setFailed(true);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-background flex flex-col items-center gap-4 px-4 py-4 sm:gap-8 sm:py-8">
      <div className="flex w-full max-w-2xl items-center justify-between gap-3">
        <Link href="/" className={buttonVariants({ variant: "outline" })}>
          <ArrowLeft aria-hidden="true" />
          {t.common.back}
        </Link>
        <LanguageToggle />
      </div>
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
            returning={returning}
          />
        )}

        {step === 2 && (
          <InterestSelector
            selected={interest}
            onSelect={setInterest}
            onContinue={handleInterestContinue}
            onBack={() => {
              setReturning(true);
              setStep(1);
            }}
          />
        )}

        {loading && (
          <p className="mt-6 text-base text-muted-foreground">
            {t.onboarding.creating}
          </p>
        )}
        {failed && (
          <p role="alert" className="mt-6 text-base text-foreground">
            {t.onboarding.failed}
          </p>
        )}
      </WelcomeCard>
    </main>
  );
}
