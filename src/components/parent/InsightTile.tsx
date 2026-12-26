// components/parent/InsightTile.tsx
// Responsibility: small labelled figure. Pure presentational.

import { Card, CardContent } from "@/components/ui/card";

export function InsightTile({ label, value }: { label: string; value: string }) {
  return (
    <Card>
      <CardContent className="space-y-1 py-5">
        <p className="text-base text-muted-foreground">{label}</p>
        <p className="font-heading text-2xl font-semibold text-foreground">
          {value}
        </p>
      </CardContent>
    </Card>
  );
}
