import { ButtonLink, Container } from "@/components/ui";

export default function NotFound() {
  return (
    <Container className="flex flex-col items-center gap-6 pt-44 pb-32 text-center">
      <p className="font-display text-7xl font-bold text-brand-600">404</p>
      <h1 className="text-3xl font-bold text-ink">Page not found</h1>
      <p className="max-w-md text-slate-600">The page you’re looking for doesn’t exist or has moved.</p>
      <div className="flex gap-3">
        <ButtonLink href="/">Go home</ButtonLink>
        <ButtonLink href="/programs" variant="secondary">
          View programs
        </ButtonLink>
      </div>
    </Container>
  );
}
