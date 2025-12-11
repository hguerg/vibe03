import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export function NotFoundPage() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center">
      <h1 className="text-6xl font-bold text-text-primary mb-4">404</h1>
      <p className="text-xl text-text-secondary mb-8">
        Page non trouvee
      </p>
      <Link to="/">
        <Button>
          <Home className="w-4 h-4 mr-2" />
          Retour a l'accueil
        </Button>
      </Link>
    </div>
  );
}
