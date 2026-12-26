// lib/focusOnOpen.ts
// Responsibility: used as the `ref` of a screen's title, puts the focus there
// when the screen opens, so a screen reader says where the child is. The title
// needs tabIndex={-1}.

export function focusOnOpen(element: HTMLElement | null): void {
  element?.focus({ preventScroll: true });
}
