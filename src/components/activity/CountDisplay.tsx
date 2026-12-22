import { useLanguage } from "@/i18n/useLanguage";

interface CountDisplayProps {
  count: number;
  target: number;
}

export function CountDisplay({ count, target }: CountDisplayProps) {
  const { t } = useLanguage();
  return (
    <p role="status" className="text-3xl font-bold">
      {t.activity.counted(count, target)}
    </p>
  );
}
