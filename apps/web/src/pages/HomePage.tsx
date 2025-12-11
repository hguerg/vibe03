import { Link } from 'react-router-dom';
import { Search, Trophy, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card, CardContent } from '@/components/ui/Card';

export function HomePage() {
  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="text-center py-12">
        <h1 className="text-4xl font-bold text-text-primary mb-4">
          EquiPerformance
        </h1>
        <p className="text-xl text-text-secondary max-w-2xl mx-auto mb-8">
          Consultez les performances des chevaux de course francais,
          l'historique des courses pattern et analysez les resultats.
        </p>
        <div className="flex justify-center gap-4">
          <Link to="/horses">
            <Button size="lg">
              <Search className="w-5 h-5 mr-2" />
              Rechercher un cheval
            </Button>
          </Link>
          <Link to="/races">
            <Button variant="outline" size="lg">
              <Trophy className="w-5 h-5 mr-2" />
              Voir les courses
            </Button>
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="grid md:grid-cols-3 gap-6">
        <Card>
          <CardContent className="py-6 text-center">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-semibold text-text-primary mb-2">
              Recherche de chevaux
            </h3>
            <p className="text-sm text-text-secondary">
              Trouvez n'importe quel cheval par son nom avec l'autocompletion.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="py-6 text-center">
            <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Trophy className="w-6 h-6 text-secondary" />
            </div>
            <h3 className="font-semibold text-text-primary mb-2">
              Courses Pattern
            </h3>
            <p className="text-sm text-text-secondary">
              Explorez les courses de Groupe 1, 2, 3 et Listed avec leur palmares.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="py-6 text-center">
            <div className="w-12 h-12 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <TrendingUp className="w-6 h-6 text-success" />
            </div>
            <h3 className="font-semibold text-text-primary mb-2">
              Analyse des performances
            </h3>
            <p className="text-sm text-text-secondary">
              Filtrez et analysez l'historique des resultats par terrain, distance et niveau.
            </p>
          </CardContent>
        </Card>
      </section>

      {/* Stats */}
      <section className="bg-surface border border-border rounded-xl p-8">
        <h2 className="text-2xl font-bold text-text-primary text-center mb-8">
          Base de donnees
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="text-center">
            <p className="text-3xl font-bold text-primary">50,000+</p>
            <p className="text-sm text-text-secondary">Chevaux</p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold text-primary">200,000+</p>
            <p className="text-sm text-text-secondary">Resultats</p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold text-primary">500+</p>
            <p className="text-sm text-text-secondary">Courses Pattern</p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold text-primary">20+</p>
            <p className="text-sm text-text-secondary">Annees de donnees</p>
          </div>
        </div>
      </section>
    </div>
  );
}
