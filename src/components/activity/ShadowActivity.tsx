// components/activity/ShadowActivity.tsx
// Responsibility: which picture makes this shadow? The shadow is the picture
// itself drawn in black, on a surface that stays light in dark mode.

import {
  ChoiceActivity,
  type ChoiceProps,
} from "@/components/activity/ChoiceActivity";
import { useLanguage } from "@/i18n/useLanguage";

export function ShadowActivity(props: ChoiceProps) {
  const { language, t } = useLanguage();
  const { image_name, labels } = props.item;

  return (
    <ChoiceActivity {...props}>
      <div className="rounded-3xl bg-learn-soft p-4 ring-1 ring-border">
        <div className="picture-surface rounded-2xl p-3">
          <img
            src={`/images/${image_name}`}
            alt={t.activity.shadowPicture(labels[image_name][language])}
            className="silhouette size-36 object-contain sm:size-44"
          />
        </div>
      </div>
    </ChoiceActivity>
  );
}
