import { portfolioData } from '../../data/portfolio';

export const Footer = () => {
  return (
    <footer className="border-t border-border mt-20 bg-muted/50 py-8">
      <div className="max-w-6xl mx-auto px-4 flex flex-col items-center justify-center gap-2">
        <p className="font-mono text-sm text-muted-foreground">
          © {new Date().getFullYear()} {portfolioData.personal.name}
        </p>
        <p className="font-mono text-xs text-muted-foreground/60 flex items-center gap-1">
          <span className="w-2 h-2 rounded-full bg-accent animate-pulse-slow"></span>
          System running smoothly
        </p>
      </div>
    </footer>
  );
};
