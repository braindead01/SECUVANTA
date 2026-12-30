import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-6 py-28 text-center">
      <h1 className="text-6xl font-extrabold text-blue-500">404</h1>
      <p className="mt-4 text-lg text-slate-300">Page not found.</p>
      <Link to="/" className="mt-6 inline-block rounded-lg bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white">
        Return Home
      </Link>
    </div>
  );
}
