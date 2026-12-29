export function SpringMark({ small = false }: { small?: boolean }) {
  return (
    <svg
      className={small ? "brand-mark small" : "brand-mark"}
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
    >
      <path d="M8 27C7 15 13 7 31 6C32 22 24 31 11 29" fill="currentColor" />
      <path
        d="M7 34L25 14M16 25V17M16 25H25"
        stroke="var(--forest)"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}
export function Brand() {
  return (
    <span className="brand">
      <SpringMark />
      <span>
        <strong>
          SPRING<span className="brand-period">.</span>
        </strong>
        <small>CONSULTANCY</small>
      </span>
    </span>
  );
}
