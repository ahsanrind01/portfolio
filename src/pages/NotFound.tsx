import { Link } from 'react-router';
import { useMeta } from '../lib/hooks';

export default function NotFound() {
  useMeta('Page not found · Ehsan Ul Haq', 'This page does not exist.', '/');
  return (
    <section className="page flex min-h-[60vh] flex-col justify-center py-24">
      <p className="label">404</p>
      <h1 className="display mt-4 text-[clamp(3rem,8vw,6rem)]">Nothing lives here.</h1>
      <p className="mt-5 max-w-[48ch] text-soft">The link may be old, or mistyped. The work is a click away.</p>
      <div className="mt-8 flex gap-3">
        <Link to="/" className="btn-solid">Go home</Link>
        <Link to="/#work" className="btn-ghost">See the work</Link>
      </div>
    </section>
  );
}
