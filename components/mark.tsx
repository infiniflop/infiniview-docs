export function Mark({ size = 33 }: { size?: number }) {
  return (
    <svg aria-hidden width={size} height={size} viewBox="0 0 32 32">
      <rect width="32" height="32" rx="8" fill="#03040A" />
      <rect
        x="4"
        y="4"
        width="24"
        height="24"
        rx="7.5"
        fill="none"
        stroke="#D2FB5A"
        strokeWidth="2"
      />
      <rect
        x="9.5"
        y="9.5"
        width="13"
        height="13"
        rx="4"
        fill="none"
        stroke="#D2FB5A"
        strokeWidth="2"
        opacity=".8"
      />
      <rect x="13.5" y="13.5" width="5" height="5" rx="1.5" fill="#D2FB5A" />
    </svg>
  );
}
