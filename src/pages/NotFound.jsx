import { Link } from "react-router-dom";

export const NotFound = () => {
  return (
    <main className="min-h-screen bg-background text-foreground flex items-center justify-center px-6">
      <div className="max-w-md w-full border-t border-border pt-8">
        <p className="section-eyebrow mb-3">Error 404</p>
        <h1 className="text-4xl font-medium tracking-tight mb-4">
          Page not found
        </h1>
        <p className="text-muted-foreground mb-8 leading-relaxed">
          The address you opened does not exist in this portfolio. Return to the
          main page to browse projects, experience, and academic records.
        </p>
        <Link to="/" className="btn-primary">
          Back to portfolio
        </Link>
      </div>
    </main>
  );
};
