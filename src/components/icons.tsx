export function HuggingFaceIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={className}
      fill="currentColor"
    >
      <path d="M12 2.75A9.25 9.25 0 1 0 21.25 12 9.26 9.26 0 0 0 12 2.75Zm0 1.5A7.75 7.75 0 1 1 4.25 12 7.76 7.76 0 0 1 12 4.25Zm-3.1 4.6a1.05 1.05 0 1 0 0 2.1 1.05 1.05 0 0 0 0-2.1Zm6.2 0a1.05 1.05 0 1 0 0 2.1 1.05 1.05 0 0 0 0-2.1ZM7.6 13.4a.75.75 0 0 0-.72.96A5.36 5.36 0 0 0 12 18.05a5.36 5.36 0 0 0 5.12-3.69.75.75 0 0 0-.72-.96Zm1.13 1.5h6.54A3.85 3.85 0 0 1 12 16.55a3.85 3.85 0 0 1-3.27-1.65Z" />
    </svg>
  );
}

export function ScholarIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={className}
      fill="currentColor"
    >
      <path d="M12 2 1 8l11 6 9-4.91V17h2V8L12 2ZM5 13.18v3.64L12 21l7-4.18v-3.64L12 17l-7-3.82Z" />
    </svg>
  );
}
