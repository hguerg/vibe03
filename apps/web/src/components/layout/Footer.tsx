export function Footer() {
  return (
    <footer className="bg-surface border-t border-border mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="text-xl">🏇</span>
            <span className="font-semibold text-text-primary">EquiPerformance</span>
          </div>

          <p className="text-sm text-text-secondary">
            Donnees des courses hippiques francaises
          </p>

          <p className="text-sm text-text-muted">
            © {new Date().getFullYear()} EquiPerformance
          </p>
        </div>
      </div>
    </footer>
  );
}
