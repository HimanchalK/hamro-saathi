// components/onboarding/NameForm.tsx
import { useLanguage } from "@/i18n/useLanguage";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

interface NameFormProps {
  value: string;
  onChange: (value: string) => void;
  onContinue: () => void;
}

export function NameForm({ value, onChange, onContinue }: NameFormProps) {
  const { t } = useLanguage();
  return (
    <div className="w-full space-y-5">
      <div className="space-y-2">
        <h2 className="text-xl font-medium text-foreground">
          {t.onboarding.nameTitle}
        </h2>
        <p className="text-sm text-muted-foreground">
          {t.onboarding.nameHint}
        </p>
      </div>

      <Input
        type="text"
        placeholder={t.onboarding.namePlaceholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-14 text-lg rounded-xl border-muted-foreground/20 bg-background px-5 focus-visible:ring-primary"
        aria-label={t.onboarding.nameTitle}
        onKeyDown={(e) => {
          if (e.key === "Enter" && !e.nativeEvent.isComposing) onContinue();
        }}
        autoComplete="given-name"
      />

      <Button
        onClick={onContinue}
        size="lg"
        className="w-full sm:w-auto text-base"
      >
        {t.common.continue}
        <ArrowRight className="ml-2 h-5 w-5" />
      </Button>
    </div>
  );
}
