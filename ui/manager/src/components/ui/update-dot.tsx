/** Static update notice; the containing control provides its accessible meaning. */
export function UpdateDot() {
  return <span data-slot="update-dot" aria-hidden="true" className="pointer-events-none absolute -top-0.5 -right-0.5 size-1.5 rounded-full bg-(--update-notice) ring-2 ring-surface" />;
}
