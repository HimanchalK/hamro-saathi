// components/parent/BackupCard.tsx
// Responsibility: save a copy of the children's data to a file and open it
// again. The file is made and read in the browser; nothing is sent anywhere.

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useLanguage } from "@/i18n/useLanguage";
import { localDay } from "@/lib/date";
import {
  childrenToReplace,
  createBackup,
  MAX_BACKUP_BYTES,
  parseBackup,
  restoreBackup,
  type Backup,
} from "@/services/backup";

type Status =
  | { kind: "saved" | "invalid" | "full" }
  | { kind: "opened"; count: number }
  | { kind: "confirm"; backup: Backup; names: string }
  | null;

export function BackupCard({
  canSave,
  onRestore,
}: {
  canSave: boolean;
  onRestore: () => void;
}) {
  const { t } = useLanguage();
  const text = t.parent.backup;
  const input = useRef<HTMLInputElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const url = useRef<string | null>(null);
  const [status, setStatus] = useState<Status>(null);

  useEffect(
    () => () => {
      if (url.current) URL.revokeObjectURL(url.current);
    },
    [],
  );

  function save() {
    if (url.current) URL.revokeObjectURL(url.current);
    url.current = URL.createObjectURL(
      new Blob([JSON.stringify(createBackup())], { type: "application/json" }),
    );
    const link = document.createElement("a");
    link.href = url.current;
    link.download = `hamro-saathi-${localDay()}.json`;
    link.click();
    setStatus({ kind: "saved" });
  }

  function restore(backup: Backup) {
    if (restoreBackup(backup)) {
      setStatus({ kind: "opened", count: Object.keys(backup.children).length });
      onRestore();
    } else {
      setStatus({ kind: "full" });
    }
  }

  async function open(file: File) {
    let backup: Backup | null = null;
    try {
      if (file.size <= MAX_BACKUP_BYTES) backup = parseBackup(await file.text());
    } catch {
      // the file could not be read
    }
    if (!backup) return setStatus({ kind: "invalid" });

    const names = childrenToReplace(backup).map((child) => child.name);
    if (names.length === 0) return restore(backup);
    setStatus({ kind: "confirm", backup, names: names.join(", ") });
  }

  return (
    <Card>
      <CardContent className="space-y-3 py-5">
        <h3
          ref={heading}
          tabIndex={-1}
          className="text-lg font-semibold outline-none"
        >
          {text.title}
        </h3>
        <p className="text-base text-muted-foreground">{text.body}</p>
        <p className="text-base font-medium text-foreground">{text.private}</p>

        {status?.kind === "confirm" ? (
          <div className="space-y-3">
            <p role="alert" className="text-base font-medium text-foreground">
              {text.replaceConfirm(status.names)}
            </p>
            <div className="flex flex-wrap gap-2">
              <Button
                autoFocus
                variant="outline"
                onClick={() => {
                  heading.current?.focus();
                  setStatus(null);
                }}
              >
                {text.cancel}
              </Button>
              <Button
                onClick={() => {
                  heading.current?.focus();
                  restore(status.backup);
                }}
              >
                {text.replace}
              </Button>
            </div>
          </div>
        ) : (
          <div className="flex flex-wrap gap-2">
            {canSave ? <Button onClick={save}>{text.save}</Button> : null}
            <Button variant="outline" onClick={() => input.current?.click()}>
              {text.open}
            </Button>
          </div>
        )}

        <input
          ref={input}
          type="file"
          accept=".json,application/json"
          hidden
          aria-label={text.open}
          onChange={(event) => {
            const file = event.target.files?.[0];
            // so that choosing the same file again is noticed
            event.target.value = "";
            if (file) open(file);
          }}
        />

        <p role="status" className="text-base text-foreground">
          {status === null || status.kind === "confirm"
            ? null
            : status.kind === "opened"
              ? text.opened(status.count)
              : text[status.kind]}
        </p>
      </CardContent>
    </Card>
  );
}
