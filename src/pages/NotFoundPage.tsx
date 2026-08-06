import { LinkButton } from "../components/ui/Button";

export default function NotFoundPage() {
  return (
    <div className="mx-auto flex max-w-md flex-1 flex-col items-center justify-center px-4 py-24 text-center">
      <h1 className="text-4xl font-extrabold text-[var(--color-ink)]">404</h1>
      <p className="mt-2 text-[var(--color-ink-muted)]">We couldn't find that page.</p>
      <LinkButton to="/" className="mt-6">
        Back to home
      </LinkButton>
    </div>
  );
}
