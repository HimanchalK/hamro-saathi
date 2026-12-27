// components/onboarding/NameForm.tsx
import { useLanguage } from "@/i18n/useLanguage";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

interface NameFormProps {
  value: string;
  onChange: (value: string) => void;
  onContinue: () => void;
  // coming back to change the name, not on the first visit
  returning: boolean;
}

export function NameForm({ value, onChange, onContinue, returning }: NameFormProps) {
  const { t } = useLanguage();
  return (
    <div className="mx-auto w-full max-w-md space-y-5">
      <div className="space-y-2">
        <h2 className="text-2xl font-medium text-foreground">
          {t.onboarding.nameTitle}
        </h2>
        <p className="text-base text-muted-foreground">
          {t.onboarding.nameHint}
        </p>
      </div>

      <Input
        autoFocus={returning}
        type="text"
        placeholder={t.onboarding.namePlaceholder}
        value={value}
        maxLength={40}
        onChange={(e) => onChange(e.target.value)}
        className="h-14 text-lg px-5"
        aria-label={t.onboarding.nameTitle}
        onKeyDown={(e) => {
          if (e.key === "Enter" && !e.nativeEvent.isComposing) onContinue();
        }}
        // the browser would suggest the adult's own name
        autoComplete="off"
      />

      <Button
        onClick={onContinue}
        disabled={!value.trim()}
        size="lg"
        className="w-full sm:w-auto text-base"
      >
        {t.common.continue}
        <ArrowRight aria-hidden="true" />
      </Button>
    </div>
  );
}
