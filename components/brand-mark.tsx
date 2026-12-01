export function BrandMark() {
  return (
    <svg
      className="size-9 shrink-0 motion-safe:transition-transform motion-safe:duration-(--motion-brand) motion-safe:group-hover:-translate-y-0.5 phone:size-[30px]"
      aria-hidden="true"
      viewBox="0 0 36 36"
      fill="none"
    >
      <path d="m4 19 14 8 14-8v6l-14 8-14-8Z" className="fill-mark-base" />
      <path d="m4 11 14 8 14-8v6l-14 8-14-8Z" className="fill-mark-middle" />
      <path d="m4 9 14-8 14 8-14 8Z" className="fill-mark-top" />
    </svg>
  );
}
