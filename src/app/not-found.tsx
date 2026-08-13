import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { GlassPanel } from '@/components/ui/GlassPanel';
import { PrimaryButton } from '@/components/ui/Button';

export default function NotFound() {
  return (
    <main className="page-wrapper" style={{ minHeight: '80vh', display: 'flex', alignItems: 'center' }}>
      <div className="bg-illumination" />

      <Container>
        <GlassPanel style={{ padding: 'var(--space-12)', textAlign: 'center', maxWidth: '600px', marginInline: 'auto' }}>
          <div className="badge-tag" style={{ marginBottom: 'var(--space-6)', marginInline: 'auto' }}>
            404 // ROUTE NOT FOUND
          </div>
          <h1 style={{ fontSize: 'var(--text-3xl)', fontWeight: 600, color: 'var(--text-0)', marginBottom: 'var(--space-4)' }}>
            Requested Path Unresolved
          </h1>
          <p style={{ color: 'var(--text-2)', fontSize: 'var(--text-sm)', lineHeight: 'var(--leading-relaxed)', marginBottom: 'var(--space-8)' }}>
            The route endpoint you are trying to reach does not exist or has been moved within the Xylarc system architecture.
          </p>
          <Link href="/">
            <PrimaryButton size="md">
              Return to System Index
            </PrimaryButton>
          </Link>
        </GlassPanel>
      </Container>
    </main>
  );
}
