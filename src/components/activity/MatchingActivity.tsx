import { ChoiceActivity, type ChoiceProps } from "@/components/activity/ChoiceActivity";
import { useLanguage } from "@/i18n/useLanguage";

export function MatchingActivity(props: ChoiceProps) {
  const { language } = useLanguage();
  const { image_name, labels } = props.item;

  return (
    <ChoiceActivity {...props}>
      {/* the coloured frame tells the question apart from the answers */}
      <div className="rounded-3xl bg-learn-soft p-4 ring-1 ring-border">
        <img
          src={`/images/${image_name}`}
          alt={labels[image_name][language]}
          className="picture-surface size-40 rounded-2xl object-contain p-3 sm:size-48"
        />
      </div>
    </ChoiceActivity>
  );
}
