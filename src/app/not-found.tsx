import Link from 'next/link';
import { Button } from '@/components/ui/Button';

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[75dvh] max-w-[720px] flex-col items-center justify-center px-5 text-center">
      <p className="type-hud-label text-[#FF5A26]">ERROR / 404</p>
      <h1 className="mt-4 font-display text-6xl font-extrabold uppercase tracking-tight text-white sm:text-8xl">
        Lost Signal
      </h1>
      <p className="mt-4 text-sm text-[#A7B0BE]">
        The route you requested doesn’t exist or has moved.
      </p>
      <Button variant="solid-white" size="md" asChild className="mt-8">
        <Link href="/">Return Home</Link>
      </Button>
    </section>
  );
}
