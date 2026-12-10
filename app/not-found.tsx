import Link from 'next/link';
import Logo from '@/components/Logo';

export default function NotFound() {
  return (
    <main id="main" className="nf">
      <Logo variant="mark" className="nf-logo" />
      <p className="kicker">404</p>
      <h1 className="display">This page is not in the vault.</h1>
      <Link href="/" className="btn btn-solid">
        Back to MavorQ
      </Link>
    </main>
  );
}
