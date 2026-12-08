import { Link } from 'react-router';
import { useMeta } from '../lib/hooks';

export default function NotFound() {
  useMeta('Page not found · Ehsan Ul Haq', 'This page does not exist.', '/');
  return (
    <section className="page flex min-h-[60vh] flex-col justify-center py-24">
      <p className="eyebrow">404</p>
      <h1 className="mt-4 text-[clamp(2.6rem,7vw,4.5rem)] font-semibold leading-none tracking-[-0.045em]">Nothing lives here.</h1>
      <p className="mt-5 max-w-[48ch] text-muted">The link may be old, or mistyped. The work is a click away.</p>
      <div className="mt-8 flex gap-3">
        <Link to="/" className="btn-primary">Go home</Link>
        <Link to="/#work" className="btn-secondary">See the work</Link>
      </div>
    </section>
  );
}
