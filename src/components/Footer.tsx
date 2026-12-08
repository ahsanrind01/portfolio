import { Link } from 'react-router';
import { profile } from '../data/profile';

export default function Footer() {
  return (
    <footer className="no-print border-t border-line">
      <div className="page flex flex-col gap-4 py-8 text-[14px] text-faint sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} {profile.name}. Designed and built by me.</p>
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          <li><a className="hover:text-ink" href={`mailto:${profile.email}`}>Email</a></li>
          <li><a className="hover:text-ink" href={profile.github.href} target="_blank" rel="noopener noreferrer">GitHub</a></li>
          <li><a className="hover:text-ink" href={profile.linkedin.href} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
          <li><Link className="hover:text-ink" to="/resume">Résumé</Link></li>
          <li><a className="hover:text-ink" href={profile.sourceUrl} target="_blank" rel="noopener noreferrer">Site source</a></li>
        </ul>
      </div>
    </footer>
  );
}
