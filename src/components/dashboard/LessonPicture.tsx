// components/dashboard/LessonPicture.tsx
// Responsibility: a small picture of what a lesson is like, made from the
// child's own chosen pictures, so it can be recognised without reading.

import { formatNumber } from "@/i18n/format";
import { useLanguage } from "@/i18n/useLanguage";
import type { ActivityType, InterestTag } from "@/types";

const Picture = ({ src, silhouette }: { src: string; silhouette?: boolean }) => (
  // eslint-disable-next-line @next/next/no-img-element -- saved for offline use as it is
  <img
    src={`/images/${src}`}
    alt=""
    className={`size-14 min-w-0 object-contain ${silhouette ? "silhouette" : ""}`}
  />
);

export function LessonPicture({
  activity,
  interest,
}: {
  activity: ActivityType;
  interest: InterestTag;
}) {
  const { language } = useLanguage();
  const [a, b] = [1, 4].map((n) => `${interest}/${interest}${n}.png`);

  return (
    <div
      aria-hidden="true"
      className="picture-surface flex h-24 items-center justify-center gap-2 rounded-xl px-3 text-neutral-700" // the surface is always light
    >
      {activity === "matching" ? (
        <>
          <Picture src={a} />
          <span className="text-2xl font-semibold">=</span>
          <Picture src={a} />
        </>
      ) : null}
      {activity === "counting"
        ? [1, 2, 3].map((n) => (
            <span key={n} className="flex min-w-0 flex-col items-center text-base font-semibold">
              <Picture src={a} />
              {formatNumber(n, language)}
            </span>
          ))
        : null}
      {activity === "sequencing"
        ? [1, 2, 5].map((n) => (
            <Picture key={n} src={`sequence/sequence1/sequence${n}.png`} />
          ))
        : null}
      {activity === "patterns" ? (
        <>
          <Picture src={a} />
          <Picture src={b} />
          <Picture src={a} />
          <span className="grid size-10 shrink-0 place-items-center rounded-lg border-2 border-dashed border-current text-xl font-semibold">
            ?
          </span>
        </>
      ) : null}
      {activity === "shadows" ? (
        <>
          <Picture src={b} silhouette />
          <span className="text-2xl font-semibold">=</span>
          <Picture src={b} />
        </>
      ) : null}
    </div>
  );
}
