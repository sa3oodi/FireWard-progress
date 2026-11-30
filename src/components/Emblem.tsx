/** FireWard emblem: a shield-like ward with a centred flame/reticle mark. Original artwork. */
export default function Emblem({ size = 32, className = "" }: { size?: number; className?: string }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" focusable="false">
      <path d="M32 3 56 11v19c0 15.5-10.2 26.4-24 31C18.2 56.4 8 45.5 8 30V11L32 3Z" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinejoin="round" />
      <path d="M32 15c4.8 6.1 9.5 10.6 9.5 17.6A9.5 9.5 0 0 1 32 42.1a9.5 9.5 0 0 1-9.5-9.5c0-4 1.8-6.9 4.2-9.6.4 3 1.8 5 3.9 6.2-.6-5.6.8-10 1.4-14.2Z" fill="var(--accent)" />
      <path d="M32 46v7M32 11V8M18 32h-4M50 32h-4" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}
