import { Link, useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';
import { useState } from 'react';

export function Header() {
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  return (
    <header className="bg-primary text-text-inverse sticky top-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <span className="text-2xl">🏇</span>
            <span className="font-bold text-xl">EquiPerformance</span>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            <Link
              to="/horses"
              className="text-text-inverse/80 hover:text-text-inverse transition-colors"
            >
              Chevaux
            </Link>
            <Link
              to="/races"
              className="text-text-inverse/80 hover:text-text-inverse transition-colors"
            >
              Courses
            </Link>
          </nav>

          {/* Search */}
          <form onSubmit={handleSearch} className="flex items-center">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
              <input
                type="search"
                placeholder="Rechercher..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-48 lg:w-64 pl-9 pr-4 py-1.5 bg-primary-light text-text-inverse placeholder:text-text-inverse/50 rounded-lg border border-primary-light focus:outline-none focus:ring-2 focus:ring-secondary"
              />
            </div>
          </form>
        </div>
      </div>
    </header>
  );
}
