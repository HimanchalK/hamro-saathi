import { ChoiceActivity, type ChoiceProps } from "@/components/activity/ChoiceActivity";
import { useLanguage } from "@/i18n/useLanguage";

export function MatchingActivity(props: ChoiceProps) {
  const { language } = useLanguage();
  const { image_name, labels } = props.item;

  return (
    <ChoiceActivity {...props}>
      <img
        src={`/images/${image_name}`}
        alt={labels[image_name][language]}
        className="w-40 h-40 object-contain"
      />
    </ChoiceActivity>
  );
}
