import { useLanguage } from "@/i18n/useLanguage";

// LoadingScreen.tsx
export function LoadingScreen() {
  const { t } = useLanguage();
  return (
    <div className="flex items-center justify-center min-h-screen">
      <p className="text-xl text-muted-foreground">{t.common.loading}</p>
    </div>
  );
}
