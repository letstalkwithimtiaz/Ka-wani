import Link from 'next/link';
import { Home, Search } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-20 text-center space-y-5">
      <h1 className="text-3xl sm:text-4xl font-bold text-text-900">
        Page or Record Not Found
      </h1>
      <p className="text-base text-text-800 max-w-lg mx-auto leading-relaxed">
        The requested manuscript record, volume archive, or editorial page does not exist or has been relocated within the repository.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3 pt-3">
        <Link
          href="/"
          className="btn-base bg-accent-700 hover:bg-accent-800 text-background-50"
        >
          <Home className="w-4 h-4" aria-hidden="true" />
          <span>Khursheed Wani Journal Home</span>
        </Link>
        <Link
          href="/journals/"
          className="btn-base border border-background-300 bg-primary-50 hover:bg-secondary-100 text-text-950"
        >
          <Search className="w-4 h-4" aria-hidden="true" />
          <span>Search Paper Archives</span>
        </Link>
      </div>
    </div>
  );
}
