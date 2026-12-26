// components/activity/ShadowActivity.tsx
// Responsibility: which picture makes this shadow? The shadow is the picture
// itself drawn in black, on a surface that stays light in dark mode.

import { ChoiceActivity, type ChoiceProps } from "@/components/activity/ChoiceActivity";
import { useLanguage } from "@/i18n/useLanguage";

export function ShadowActivity(props: ChoiceProps) {
  const { language, t } = useLanguage();
  const { image_name, labels } = props.item;

  return (
    <ChoiceActivity {...props}>
      <div className="picture-surface rounded-2xl border-2 border-border p-3">
        <img
          src={`/images/${image_name}`}
          alt={t.activity.shadowPicture(labels[image_name][language])}
          className="silhouette w-40 h-40 object-contain"
        />
      </div>
    </ChoiceActivity>
  );
}
